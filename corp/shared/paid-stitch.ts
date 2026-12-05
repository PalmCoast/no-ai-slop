// Paid-stitch (2026-12-05): join a Stripe payment back to the visit that clicked Buy.
//  - /go mints an opaque random click token, appends it to client_reference_id, and stores
//    token -> {distinct_id, session id, utm_*, slug, from, ts} in Netlify Blobs.
//  - The Stripe webhook verifies the signature, looks the token up, and captures a PostHog
//    `paid` event on the SAME distinct_id. No person id ever travels in a URL.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { POSTHOG_HOST, POSTHOG_KEY, POSTHOG_PROJECT } from "./go-gate.ts";

export const TOKEN_STORE = "go-tokens";
export const PAID_STORE = "paid-events";
export const PAID_LIB = "agenthive-stripe-webhook";
export const SIGNATURE_TOLERANCE_S = 300;

export type ClickRecord = {
  token: string;
  distinct_id: string;
  session_id: string | null;
  slug: string;
  from: string;
  ts: string;
  internal: boolean;
  utms: Record<string, string>;
};

/** Minimal slice of a Netlify Blobs store, so tests can pass an in-memory one. */
export interface BlobLike {
  get(key: string, opts?: { type: "json" }): Promise<unknown>;
  setJSON(key: string, value: unknown, opts?: { onlyIfNew?: boolean }): Promise<{ modified: boolean } | void>;
  delete(key: string): Promise<void>;
}

export const newClickToken = (): string => randomBytes(8).toString("hex"); // 16 hex chars, 64 bits
const TOKEN_RE = /_([a-f0-9]{16})$/;
const REF_RE = /^ah_[a-z0-9-]*_[a-z0-9-]+_([a-f0-9]{16})$/;

/** Pull the click token out of a client_reference_id, or null when it is not one of ours. */
export function tokenFromReference(ref: string | null | undefined): string | null {
  const m = REF_RE.exec(String(ref || ""));
  return m ? m[1] : null;
}
export { TOKEN_RE };

export async function saveClick(store: BlobLike, rec: ClickRecord): Promise<void> {
  await store.setJSON(`tok/${rec.token}`, rec);
}

export async function loadClick(store: BlobLike, token: string): Promise<ClickRecord | null> {
  const v = (await store.get(`tok/${token}`, { type: "json" })) as ClickRecord | null;
  return v && typeof v === "object" && v.distinct_id ? v : null;
}

// ---- Stripe signature (no SDK: HMAC-SHA256 over `${t}.${rawBody}`) ----
export function verifyStripeSignature(
  rawBody: string,
  header: string | null,
  secret: string,
  nowS: number = Math.floor(Date.now() / 1000),
  toleranceS = SIGNATURE_TOLERANCE_S,
): boolean {
  if (!header || !secret) return false;
  let t = "";
  const v1: string[] = [];
  for (const part of header.split(",")) {
    const [k, v] = part.split("=");
    if (k?.trim() === "t") t = (v || "").trim();
    else if (k?.trim() === "v1" && v) v1.push(v.trim());
  }
  const ts = Number(t);
  if (!t || !Number.isFinite(ts) || v1.length === 0) return false;
  if (Math.abs(nowS - ts) > toleranceS) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${rawBody}`).digest();
  return v1.some((sig) => {
    const got = Buffer.from(sig, "hex");
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
}

/** Test helper: produce a valid Stripe-Signature header for a payload. */
export function signStripePayload(rawBody: string, secret: string, tS = Math.floor(Date.now() / 1000)): string {
  const sig = createHmac("sha256", secret).update(`${tS}.${rawBody}`).digest("hex");
  return `t=${tS},v1=${sig}`;
}

type StripeSession = {
  id?: string;
  object?: string;
  client_reference_id?: string | null;
  amount_total?: number | null;
  currency?: string | null;
  payment_status?: string | null;
  payment_link?: string | null;
  mode?: string | null;
  metadata?: Record<string, string> | null;
};
export type StripeEvent = { id?: string; type?: string; data?: { object?: StripeSession } };

export const PAID_EVENT_TYPES = new Set(["checkout.session.completed", "checkout.session.async_payment_succeeded"]);

export type PaidResult =
  | { status: "ignored"; reason: string }
  | { status: "duplicate"; session: string }
  | { status: "captured"; session: string; via: "stitched" | "unstitched"; distinct_id: string; internal?: boolean }
  | { status: "skipped_internal"; session: string };

type CaptureFetch = (input: string, init: RequestInit) => Promise<{ ok?: boolean; status?: number } | unknown>;

export function paidProperties(sess: StripeSession, rec: ClickRecord | null, distinctId: string): Record<string, unknown> {
  const minor = typeof sess.amount_total === "number" ? sess.amount_total : null;
  return {
    // Money + product
    amount: minor === null ? null : minor / 100,
    amount_minor: minor,
    currency: (sess.currency || "").toLowerCase() || null,
    product: rec?.slug || sess.metadata?.product_key || sess.metadata?.offer || "unknown",
    mode: sess.mode || null,
    payment_link: sess.payment_link || null,
    stripe_session_id: sess.id || null,
    client_reference_id: sess.client_reference_id || null,
    // Visit attribution (same shape as buy_click so one funnel query reads both)
    ...(rec?.utms || {}),
    from: rec?.from ?? null,
    slug: rec?.slug ?? null,
    click_ts: rec?.ts ?? null,
    via: rec ? "stitched" : "unstitched",
    id_source: rec ? "click_token" : "stripe_session",
    $session_id: rec?.session_id ?? null,
    distinct_id: distinctId,
    site: "agenthiveinc.com",
    project: POSTHOG_PROJECT,
    source: "stripe_webhook",
    $lib: PAID_LIB,
    $source: "stripe_webhook",
    $process_person_profile: true,
  };
}

/**
 * Handle one verified Stripe event. Idempotent on the Checkout Session id: the first delivery claims
 * `paid/<session>` with onlyIfNew; a retry sees the claim and returns "duplicate". If PostHog fails,
 * the claim is released and the error rethrown so Stripe retries.
 */
export async function handlePaidEvent(
  evt: StripeEvent,
  deps: { tokens: BlobLike; paid: BlobLike; fetchImpl?: CaptureFetch; timeoutMs?: number },
): Promise<PaidResult> {
  if (!evt.type || !PAID_EVENT_TYPES.has(evt.type)) return { status: "ignored", reason: "event_type" };
  const sess = evt.data?.object;
  if (!sess?.id) return { status: "ignored", reason: "no_session" };
  if (sess.payment_status !== "paid") return { status: "ignored", reason: "not_paid_yet" };

  const token = tokenFromReference(sess.client_reference_id);
  const rec = token ? await loadClick(deps.tokens, token).catch(() => null) : null;
  if (rec?.internal) {
    // Our own QA clicks never reach PostHog, even when they pay.
    return { status: "skipped_internal", session: sess.id };
  }

  const claim = await deps.paid.setJSON(`paid/${sess.id}`, { ts: new Date().toISOString(), event: evt.id || null }, { onlyIfNew: true });
  if (claim && (claim as { modified: boolean }).modified === false) return { status: "duplicate", session: sess.id };

  const distinctId = rec?.distinct_id || `stripe-session-${sess.id}`;
  const props = paidProperties(sess, rec, distinctId);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), deps.timeoutMs ?? 4000);
  try {
    const f = deps.fetchImpl ?? fetch;
    const res = (await f(`${POSTHOG_HOST}/batch/`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        api_key: POSTHOG_KEY,
        batch: [{ event: "paid", distinct_id: distinctId, properties: props, timestamp: new Date().toISOString() }],
      }),
      signal: ctrl.signal,
    })) as { ok?: boolean; status?: number } | undefined;
    if (res && res.ok === false) throw new Error(`posthog capture failed: ${res.status}`);
  } catch (e) {
    await deps.paid.delete(`paid/${sess.id}`).catch(() => undefined);
    throw e;
  } finally {
    clearTimeout(timer);
  }
  return { status: "captured", session: sess.id, via: rec ? "stitched" : "unstitched", distinct_id: distinctId };
}

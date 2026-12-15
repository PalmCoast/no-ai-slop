import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// One in-memory Netlify Blobs, shared by the /go function and the webhook, keyed by store name.
const stores = new Map<string, Map<string, unknown>>();
const writes: string[] = [];
vi.mock("@netlify/blobs", () => ({
  getStore: ({ name }: { name: string }) => {
    const m = stores.get(name) ?? new Map<string, unknown>();
    stores.set(name, m);
    return {
      get: async (k: string) => (m.has(k) ? m.get(k) : null),
      setJSON: async (k: string, v: unknown, o?: { onlyIfNew?: boolean }) => {
        writes.push(`${name}:${k}`);
        if (o?.onlyIfNew && m.has(k)) return { modified: false };
        m.set(k, v);
        return { modified: true };
      },
      delete: async (k: string) => void m.delete(k),
    };
  },
}));

import go from "../netlify/functions/go";
import webhook from "../netlify/functions/stripe-webhook";
import {
  newClickToken,
  signStripePayload,
  tokenFromReference,
  verifyStripeSignature,
} from "../shared/paid-stitch";
import { GO_LINKS, goTarget } from "../shared/go-links";
import { BOT_FORBIDDEN_BODY, POSTHOG_COOKIE } from "../shared/go-gate";

const SECRET = "whsec_test_not_a_real_secret";
const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const SITE_REFERER = "https://agenthiveinc.com/consult";

const ctx = (name: string, waits: Promise<unknown>[] = []) =>
  ({ params: { name }, geo: { country: { code: "US" } }, waitUntil: (p: Promise<unknown>) => void waits.push(p) }) as never;

const phCookie = (id: string) =>
  `${POSTHOG_COOKIE}=${encodeURIComponent(JSON.stringify({ distinct_id: id, $sesid: [0, "ses-abc-123", 0] }))}`;

function session(over: Record<string, unknown> = {}) {
  return {
    id: "cs_live_test_1",
    object: "checkout.session",
    client_reference_id: null,
    amount_total: 250000,
    currency: "usd",
    payment_status: "paid",
    payment_link: "plink_test",
    mode: "payment",
    metadata: { offer: "sprint" },
    ...over,
  };
}
const eventBody = (sess: Record<string, unknown>, type = "checkout.session.completed", id = "evt_1") =>
  JSON.stringify({ id, type, data: { object: sess } });

function stripePost(raw: string, opts: { secret?: string; header?: string } = {}) {
  return new Request("https://agenthiveinc.com/api/stripe/webhook", {
    method: "POST",
    headers: { "stripe-signature": opts.header ?? signStripePayload(raw, opts.secret ?? SECRET) },
    body: raw,
  });
}

const posted = (f: ReturnType<typeof vi.fn>) =>
  f.mock.calls.map((c) => JSON.parse((c[1] as RequestInit).body as string) as { batch: { event: string; distinct_id: string; properties: Record<string, unknown> }[] });

beforeEach(() => {
  stores.clear();
  writes.length = 0;
  process.env.STRIPE_WEBHOOK_SECRET = SECRET;
});
afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.STRIPE_WEBHOOK_SECRET;
});

describe("click token + reference id", () => {
  it("mints 16 hex chars, no person data, and round-trips through client_reference_id", () => {
    const t = newClickToken();
    expect(t).toMatch(/^[a-f0-9]{16}$/);
    expect(newClickToken()).not.toBe(t);
    const url = new URL(goTarget("sprint", "ext-mail-google-com", t)!);
    const ref = url.searchParams.get("client_reference_id")!;
    expect(ref).toBe(`ah_ext-mail-google-com_sprint_${t}`);
    expect(tokenFromReference(ref)).toBe(t);
  });
  it("does not read a token from foreign, slug-only, or empty references", () => {
    for (const r of ["ah_direct_sprint", "ph_undefined", "botlock_pq-snapshot", "", null, "ah_x_sprint_ZZZZZZZZZZZZZZZZ"]) {
      expect(tokenFromReference(r as string | null)).toBeNull();
    }
  });
  it("goTarget without a token is unchanged (old reference format)", () => {
    expect(new URL(goTarget("sprint", "x")!).searchParams.get("client_reference_id")).toBe("ah_x_sprint");
  });
});

describe("Stripe signature", () => {
  const body = eventBody(session());
  it("accepts a correctly signed payload", () => {
    expect(verifyStripeSignature(body, signStripePayload(body, SECRET), SECRET)).toBe(true);
  });
  it("rejects wrong secret, tampered body, stale timestamp, junk and missing headers", () => {
    expect(verifyStripeSignature(body, signStripePayload(body, "whsec_other"), SECRET)).toBe(false);
    expect(verifyStripeSignature(body + " ", signStripePayload(body, SECRET), SECRET)).toBe(false);
    const old = Math.floor(Date.now() / 1000) - 3600;
    expect(verifyStripeSignature(body, signStripePayload(body, SECRET, old), SECRET)).toBe(false);
    expect(verifyStripeSignature(body, "t=1,v1=zz", SECRET)).toBe(false);
    expect(verifyStripeSignature(body, null, SECRET)).toBe(false);
    expect(verifyStripeSignature(body, signStripePayload(body, SECRET), "")).toBe(false);
  });
});

describe("/go mints and stores the click token (bot gate unchanged)", () => {
  it("human same-site 302 carries a token, stores token -> distinct_id/session/utm/slug, and no person id is in the URL", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await go(
      new Request("https://agenthiveinc.com/go/sprint?utm_source=x&utm_campaign=launch", {
        headers: { "user-agent": BROWSER_UA, referer: SITE_REFERER, cookie: phCookie("ph-person-777") },
      }),
      ctx("sprint", waits),
    );
    await Promise.all(waits);
    expect(res.status).toBe(302);
    const loc = new URL(res.headers.get("location")!);
    const ref = loc.searchParams.get("client_reference_id")!;
    const token = tokenFromReference(ref)!;
    expect(token).toMatch(/^[a-f0-9]{16}$/);
    expect(loc.toString()).not.toMatch(/ph-person-777|ses-abc-123/);
    const rec = stores.get("go-tokens")!.get(`tok/${token}`) as Record<string, unknown>;
    expect(rec).toMatchObject({ distinct_id: "ph-person-777", session_id: "ses-abc-123", slug: "sprint", internal: false });
    expect(rec.utms).toMatchObject({ utm_campaign: "sprint", utm_source: "agenthiveinc.com" });
    // the buy/go click event carries the same reference
    expect(posted(fetchMock)[0].batch[0].properties.client_reference_id).toBe(ref);
  });

  // 2026-12-15: curl is a scanner UA now — plain 302 (never blocked), but still no token
  // minted and nothing stored, exactly like the bots below except for the status.
  it("scanner curl gets a plain 302 with no token minted and nothing stored", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    const waits: Promise<unknown>[] = [];
    const res = await go(
      new Request("https://agenthiveinc.com/go/sprint", { headers: { "user-agent": "curl/8.4.0", referer: SITE_REFERER } }),
      ctx("sprint", waits),
    );
    await Promise.all(waits);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(goTarget("sprint", "consult"));
    expect(tokenFromReference(new URL(res.headers.get("location")!).searchParams.get("client_reference_id"))).toBeNull();
    expect(writes.filter((w) => w.startsWith("go-tokens"))).toEqual([]);
  });

  it.each([
    ["Googlebot", "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"],
    ["GPTBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.1)"],
    ["empty UA", ""],
  ])("bot %s still gets 403, no Location, no token minted, nothing stored", async (_n, ua) => {
    const res = await go(new Request("https://agenthiveinc.com/go/sprint", { headers: { "user-agent": ua, referer: SITE_REFERER } }), ctx("sprint"));
    expect(res.status).toBe(403);
    expect(res.headers.get("location")).toBeNull();
    expect(await res.text()).toBe(BOT_FORBIDDEN_BODY);
    expect(writes.filter((w) => w.startsWith("go-tokens"))).toEqual([]);
  });

  it("a bare human hit (no referer/cookie) gets the interstitial: 200, no Location, no token, nothing stored", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    const res = await go(new Request("https://agenthiveinc.com/go/sprint", { headers: { "user-agent": BROWSER_UA } }), ctx("sprint"));
    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
    expect(writes.filter((w) => w.startsWith("go-tokens"))).toEqual([]);
  });

  it("QA user agent is stored flagged internal; page links (301) never mint a token", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    const waits: Promise<unknown>[] = [];
    const res = await go(new Request("https://agenthiveinc.com/go/sprint", { headers: { "user-agent": "ah-clicktest", referer: SITE_REFERER } }), ctx("sprint", waits));
    await Promise.all(waits);
    const token = tokenFromReference(new URL(res.headers.get("location")!).searchParams.get("client_reference_id"))!;
    expect((stores.get("go-tokens")!.get(`tok/${token}`) as { internal: boolean }).internal).toBe(true);
    const page = Object.keys(GO_LINKS).find((k) => GO_LINKS[k].kind === "page")!;
    const r2 = await go(new Request(`https://agenthiveinc.com/go/${page}`, { headers: { "user-agent": BROWSER_UA, referer: SITE_REFERER } }), ctx(page));
    expect(r2.status).toBe(301);
    expect(r2.headers.get("location")).not.toMatch(/client_reference_id/);
  });
});

describe("Stripe webhook -> PostHog paid", () => {
  async function clickAndGetRef(distinct = "ph-person-777") {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    const waits: Promise<unknown>[] = [];
    const res = await go(
      new Request("https://agenthiveinc.com/go/sprint?utm_source=x", {
        headers: { "user-agent": BROWSER_UA, referer: SITE_REFERER, cookie: phCookie(distinct) },
      }),
      ctx("sprint", waits),
    );
    await Promise.all(waits);
    return new URL(res.headers.get("location")!).searchParams.get("client_reference_id")!;
  }

  it("signed fake payload with a known token -> one `paid` on the SAME distinct_id with amount, currency, product, utm_*", async () => {
    const ref = await clickAndGetRef();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);
    const res = await webhook(stripePost(eventBody(session({ client_reference_id: ref }))));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ received: true, status: "captured", via: "stitched", distinct_id: "ph-person-777" });
    const [body] = posted(fetchMock);
    expect(body.batch).toHaveLength(1);
    const ev = body.batch[0];
    expect(ev.event).toBe("paid");
    expect(ev.distinct_id).toBe("ph-person-777");
    expect(ev.properties).toMatchObject({
      amount: 2500,
      amount_minor: 250000,
      currency: "usd",
      product: "sprint",
      via: "stitched",
      utm_source: "agenthiveinc.com",
      utm_campaign: "sprint",
      stripe_session_id: "cs_live_test_1",
      client_reference_id: ref,
      $session_id: "ses-abc-123",
      source: "stripe_webhook",
    });
    expect(JSON.stringify(ev.properties)).not.toMatch(/email|whsec/i);
  });

  it("missing/foreign token -> still logs paid with via=unstitched on a stripe-session id", async () => {
    for (const ref of [null, "ph_undefined", "ah_direct_sprint", "ah_x_sprint_0123456789abcdef" /* unknown token */]) {
      stores.get("paid-events")?.clear();
      const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
      vi.stubGlobal("fetch", fetchMock);
      const res = await webhook(stripePost(eventBody(session({ client_reference_id: ref }))));
      expect(res.status).toBe(200);
      const ev = posted(fetchMock)[0].batch[0];
      expect(ev.event).toBe("paid");
      expect(ev.distinct_id).toBe("stripe-session-cs_live_test_1");
      expect(ev.properties).toMatchObject({ via: "unstitched", product: "sprint", amount: 2500 });
    }
  });

  it("duplicate delivery (same session) captures exactly once", async () => {
    const ref = await clickAndGetRef();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);
    const raw = eventBody(session({ client_reference_id: ref }));
    const a = await webhook(stripePost(raw));
    const b = await webhook(stripePost(raw));
    const c = await webhook(stripePost(eventBody(session({ client_reference_id: ref }), "checkout.session.async_payment_succeeded", "evt_2")));
    expect((await a.json()).status).toBe("captured");
    expect((await b.json()).status).toBe("duplicate");
    expect((await c.json()).status).toBe("duplicate");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("bad or missing signature -> 400 and nothing captured; no secret configured -> 503; GET -> 405", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const raw = eventBody(session());
    expect((await webhook(stripePost(raw, { secret: "whsec_wrong" }))).status).toBe(400);
    expect((await webhook(new Request("https://agenthiveinc.com/api/stripe/webhook", { method: "POST", body: raw }))).status).toBe(400);
    expect((await webhook(new Request("https://agenthiveinc.com/api/stripe/webhook"))).status).toBe(405);
    delete process.env.STRIPE_WEBHOOK_SECRET;
    expect((await webhook(stripePost(raw))).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("ignores other event types and sessions that are not paid yet", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const other = await webhook(stripePost(eventBody(session(), "checkout.session.expired")));
    const unpaid = await webhook(stripePost(eventBody(session({ payment_status: "unpaid" }))));
    expect((await other.json()).status).toBe("ignored");
    expect((await unpaid.json()).status).toBe("ignored");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("our own QA click (internal) never reaches PostHog", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    const waits: Promise<unknown>[] = [];
    const r = await go(new Request("https://agenthiveinc.com/go/sprint", { headers: { "user-agent": "ah-clicktest", referer: SITE_REFERER } }), ctx("sprint", waits));
    await Promise.all(waits);
    const ref = new URL(r.headers.get("location")!).searchParams.get("client_reference_id")!;
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const res = await webhook(stripePost(eventBody(session({ client_reference_id: ref }))));
    expect((await res.json()).status).toBe("skipped_internal");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("PostHog failure -> 500 and the claim is released so Stripe's retry captures it", async () => {
    const raw = eventBody(session());
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    expect((await webhook(stripePost(raw))).status).toBe(500);
    expect(stores.get("paid-events")!.has("paid/cs_live_test_1")).toBe(false);
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);
    const retry = await webhook(stripePost(raw));
    expect((await retry.json()).status).toBe("captured");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

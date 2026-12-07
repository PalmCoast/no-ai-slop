import type { Config, Context } from "@netlify/functions";
import { hiveStore } from "../lib/store.ts";
import { mailConfigured, sendAlert } from "../lib/proto-mail.ts";
import {
  ALLOWED_ORIGINS,
  ALLOWED_ORIGIN_RE,
  PROTO_TEST_INBOX,
  cleanSize,
  cleanUrl,
  clip,
  isInternalEmail,
  isTestEmail,
  leadId,
  normalizeEmail,
  validEmail,
  type ProtoLead,
} from "../../shared/proto.ts";

/**
 * POST /api/proto  (Daniel's spec 2026-12-07). One JSON endpoint for the three funnel steps:
 *   action "hero"   : email from the hero form. Saved immediately (minute 0), alert email to Daniel, queued for the 15-minute follow-up.
 *   action "scope"  : /triage step 1 (what to build, optional site, team size). Cancels the follow-up.
 *   action "booked" : the visitor says they booked a time.
 * Leads live in the Netlify Blobs store "agenthive-corp" under proto-leads/<id>; proto-pending/<id> is the follow-up queue.
 * A filled honeypot (website_confirm) is silently dropped: 200 ok, nothing stored, nothing sent.
 */
function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") || "";
  const h: Record<string, string> = { "cache-control": "no-store", vary: "origin" };
  if (ALLOWED_ORIGINS.includes(origin) || ALLOWED_ORIGIN_RE.test(origin)) {
    h["access-control-allow-origin"] = origin;
    h["access-control-allow-methods"] = "POST, OPTIONS";
    h["access-control-allow-headers"] = "content-type";
    h["access-control-max-age"] = "86400";
  }
  return h;
}

const reply = (req: Request, status: number, body: object) => Response.json(body, { status, headers: corsHeaders(req) });

function utmOf(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (/^utm_[a-z0-9_]{1,20}$/i.test(k) && v) out[k.toLowerCase()] = clip(v, 120);
    }
  }
  return out;
}

export default async (req: Request, context: Context) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
  if (req.method !== "POST") return reply(req, 405, { ok: false, error: "Method not allowed" });
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape");
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(req, 400, { ok: false, error: "Send JSON." });
  }
  // Honeypot: pretend it worked, store nothing, send nothing.
  if (clip(body.website_confirm, 200)) return reply(req, 200, { ok: true });

  const action = clip(body.action, 12);
  const email = normalizeEmail(body.email);
  if (!validEmail(email)) return reply(req, 400, { ok: false, error: "Enter a valid work email." });
  const id = await leadId(email);
  const store = hiveStore();
  const key = `proto-leads/${id}`;
  const now = new Date().toISOString();
  const site = clip(body.site, 60) || "agenthiveinc.com";
  let lead = (await store.get(key, { type: "json" }).catch(() => null)) as ProtoLead | null;

  if (action === "hero" || !lead) {
    const isNew = !lead;
    lead = lead ?? {
      email,
      site,
      from: clip(body.from, 80) || "hero",
      page: clip(body.page, 120) || "/",
      utm: utmOf(body.utm),
      distinct_id: clip(body.distinct_id, 80),
      hero_at: now,
      test: isTestEmail(email),
      country: context.geo?.country?.code || null,
    };
    if (isNew) {
      try {
        await store.setJSON(key, lead);
        if (action !== "booked") await store.setJSON(`proto-pending/${id}`, { email, hero_at: lead.hero_at });
      } catch (e) {
        console.error("proto: blob write failed", e);
        return reply(req, 500, { ok: false, error: "Could not save that. Try again in a moment." });
      }
      // Alert Daniel (minute 0). Test/internal addresses are skipped, except the one designated test inbox.
      if (action === "hero" && (!isInternalEmail(email) || email === PROTO_TEST_INBOX) && mailConfigured()) {
        const res = await sendAlert({ email, site, from: lead.from, page: lead.page, test: lead.test, at: now });
        lead.alert_status = res.status;
        if (res.ok) lead.alert_sent_at = new Date().toISOString();
        await store.setJSON(key, lead).catch(() => undefined);
      } else if (action === "hero") {
        lead.alert_status = mailConfigured() ? "skipped-internal" : "no-mail-key";
        await store.setJSON(key, lead).catch(() => undefined);
      }
    }
  }

  if (action === "scope") {
    const what = clip(body.what, 2000);
    if (!what) return reply(req, 400, { ok: false, error: "Tell us what to build first." });
    lead.scope = { what, url: cleanUrl(body.url), size: cleanSize(body.size), at: now };
    try {
      await store.setJSON(key, lead);
      await store.delete(`proto-pending/${id}`);
    } catch (e) {
      console.error("proto: scope write failed", e);
      return reply(req, 500, { ok: false, error: "Could not save that. Try again in a moment." });
    }
  } else if (action === "booked") {
    lead.booked_at = now;
    await store.setJSON(key, lead).catch((e: unknown) => console.error("proto: booked write failed", e));
  }
  return reply(req, 200, { ok: true });
};

export const config: Config = {
  path: "/api/proto",
  method: ["POST", "OPTIONS"],
};

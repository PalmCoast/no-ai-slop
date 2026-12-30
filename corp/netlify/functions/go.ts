import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import { cleanToken, goTarget, GO_LINKS } from "../../shared/go-links.ts";
import { TOKEN_STORE, newClickToken, saveClick, type BlobLike } from "../../shared/paid-stitch.ts";
import { TRIAGE_SCHEDULE_URL } from "../../shared/brand.ts";
import {
  BOT_FORBIDDEN_BODY,
  captureGoEvents,
  classifyUa,
  distinctIdFromRequest,
  goClickProperties,
  goOkSetCookie,
  hasClientDistinctId,
  idInfoFromRequest,
  interstitialHtml,
  isHiveHost,
  isInternalIp,
  isInternalTraffic,
  isPrefetch,
  phIdsFromUrl,
  POSTHOG_TIMEOUT_MS,
  recordIpSlugHit,
  resolveGoGate,
  SCANNER_UA_RE,
  sessionIdFromRequest,
  stitchIds,
  type GoHitStore,
  type IdInfo,
} from "../../shared/go-gate.ts";

function fromOf(url: URL, referer: string): string {
  const q = cleanToken(url.searchParams.get("from"));
  if (q) return q;
  try {
    const r = new URL(referer);
    if (isHiveHost(r.hostname)) {
      return cleanToken(r.pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "-")) || "home";
    }
    if (/(^|\.)(t\.co|x\.com|twitter\.com)$/i.test(r.hostname)) return "x";
    return cleanToken("ext-" + r.hostname);
  } catch {
    return "direct";
  }
}

const noStore = {
  "cache-control": "no-store, max-age=0",
  "x-robots-tag": "noindex, nofollow",
};

function clientIp(req: Request, context: Context): string | null {
  const forwarded = req.headers.get("x-forwarded-for") || req.headers.get("x-nf-client-connection-ip") || "";
  const first = forwarded.split(",")[0]?.trim();
  if (first) return first.slice(0, 80);
  const ip = (context as Context & { ip?: string }).ip;
  return ip ? String(ip).slice(0, 80) : null;
}

type ScannerVerdict = {
  scanner: boolean;
  reason: "scanner_ua" | "ip_velocity" | null;
  phDid: string | null;
  phSid: string | null;
  ip: string | null;
  ua: string;
};

// 2026-12-15: one scanner verdict per /go request. A request with any browser identity
// (ph_did query stitch, ph_stitch/PostHog/ah_go_id cookie) is never a scanner; without
// one, a scripted-client UA or 3+ distinct slugs from one IP in 30s is. Prefetch hits
// are not recorded for velocity.
async function scannerVerdict(req: Request, context: Context, url: URL, slug: string): Promise<ScannerVerdict> {
  const ua = req.headers.get("user-agent") || "";
  const ip = clientIp(req, context);
  const { did: phDid, sid: phSid } = phIdsFromUrl(url);
  const base = { phDid, phSid, ip, ua };
  if (hasClientDistinctId(req, phDid)) return { ...base, scanner: false, reason: null };
  let velocity = false;
  if (ip && !isPrefetch(req)) {
    let store: GoHitStore | null = null;
    try {
      store = getStore({ name: "go-scanner-hits", consistency: "strong" }) as unknown as GoHitStore;
    } catch {
      store = null;
    }
    velocity = await recordIpSlugHit(store, ip, slug).catch(() => false);
  }
  if (SCANNER_UA_RE.test(ua)) return { ...base, scanner: true, reason: "scanner_ua" };
  if (velocity) return { ...base, scanner: true, reason: "ip_velocity" };
  return { ...base, scanner: false, reason: null };
}

/** Capture identity for the existing go_click/triage_click/buy_click paths: ph_did/ph_sid win when present. */
function captureIdentity(
  req: Request,
  phDid: string | null,
  phSid: string | null,
  fallbackId: string,
): { captureId: string; sessionId: string | null; idInfo: IdInfo; via: "server_go" | "client_stitched" } {
  if (!phDid) {
    return { captureId: fallbackId, sessionId: sessionIdFromRequest(req), idInfo: idInfoFromRequest(req), via: "server_go" };
  }
  return {
    captureId: phDid,
    sessionId: phSid ?? sessionIdFromRequest(req),
    idInfo: { stitched: true, source: "query", clickId: stitchIds(req).cid },
    via: "client_stitched",
  };
}

/** go_scanner_hit only (no go_click/triage_click). Suppressed for prefetch, our own WARP IPs, and test UAs. */
async function captureScannerHit(
  req: Request,
  context: Context,
  verdict: ScannerVerdict,
  slug: string,
  from: string,
  dest: URL,
  url: URL,
  referer: string,
): Promise<void> {
  if (isPrefetch(req) || isInternalIp(verdict.ip) || classifyUa(verdict.ua).kind === "test") return;
  const { id } = distinctIdFromRequest(req);
  const properties = {
    ...goClickProperties({
      slug,
      from,
      dest,
      requestUrl: url,
      referer,
      kind: "bot",
      country: context.geo?.country?.code || null,
      gate: "scanner",
      userAgent: verdict.ua,
      ip: verdict.ip,
      sessionId: null,
      idInfo: { stitched: false, source: "anon", clickId: null },
    }),
    ua: verdict.ua.slice(0, 400),
    reason: verdict.reason,
  };
  const send = captureGoEvents(id, properties, fetch, POSTHOG_TIMEOUT_MS, ["go_scanner_hit"]).catch((e: unknown) =>
    console.error("go: posthog capture failed", e),
  );
  if (context.waitUntil) context.waitUntil(send);
  else await send;
}

export default async (req: Request, context: Context) => {
  const url = new URL(req.url);
  const name = cleanToken(context.params?.name || url.pathname.split("/").pop(), 60);
  // Direct checkout retired 2026-11-27: sprint and retainer are triage-first, then invoiced.
  if (name === "sprint" || name === "retainer") {
    return new Response(null, { status: 301, headers: { ...noStore, location: "https://firstdeploy.ai/triage" } });
  }

  const referer = req.headers.get("referer") || "";
  const from = fromOf(url, referer);

  // 2026-11-27: /go/triage logs the free-triage click server-side, then 302s to the
  // same Google appointment schedule /triage uses. Nothing to protect, so bots get
  // the 302 too, but only non-internal human hits are sent to PostHog.
  if (name === "triage") {
    const verdict = await scannerVerdict(req, context, url, name);
    return triage(req, context, url, referer, from, verdict);
  }

  const baseTarget = goTarget(name, from);
  if (!baseTarget) {
    return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
  }

  // 2026-11-30 batch: the retired $997/mo /go/ads-engine link lands on the sprint page with a plain 301.
  // 2026-12-01: same for every retired link that now points at one of our own pages (ads-sprint, consult-30,
  // concierge): no "Continue to checkout" interstitial for a plain page, and no bot 403.
  if (name === "ads-engine" || GO_LINKS[name]?.kind === "page") {
    // 2026-12-15: scanner hits on page slugs still get today's plain 301, plus go_scanner_hit only.
    const verdict = await scannerVerdict(req, context, url, name);
    if (verdict.scanner) {
      await captureScannerHit(req, context, verdict, name, from, new URL(baseTarget), url, referer);
    }
    return new Response(null, { status: 301, headers: { ...noStore, location: baseTarget } });
  }

  const ua = req.headers.get("user-agent") || "";
  const { test, bot, kind } = classifyUa(ua);
  const prefetch = isPrefetch(req);
  const verdict = await scannerVerdict(req, context, url, name);
  const gate = bot ? null : resolveGoGate(req, url, name);
  // 2026-12-05 paid-stitch: a person who is actually being sent to a Stripe link gets an opaque click token
  // appended to client_reference_id. Bots and interstitial views keep the plain reference (no token minted).
  const clickToken = gate && GO_LINKS[name]?.kind === "stripe" ? newClickToken() : "";
  const target = clickToken ? goTarget(name, from, clickToken)! : baseTarget;
  const dest = new URL(target);

  if (req.method === "GET" && !prefetch) {
    const ts = new Date().toISOString();
    const rand = Math.random().toString(36).slice(2, 8);
    const key = `ev/${name}/${ts.slice(0, 10)}/${ts}_${kind}_${from}_${rand}`;
    const event = {
      name,
      from,
      referer: referer.slice(0, 500),
      ts,
      ua: ua.slice(0, 400),
      bot,
      test,
      country: context.geo?.country?.code || null,
      target,
      gate: gate || (bot ? "bot" : "interstitial"),
    };
    try {
      const write = getStore({ name: "go-clicks", consistency: "strong" }).setJSON(key, event);
      if (context.waitUntil) context.waitUntil(write.catch((e: unknown) => console.error("go: blob write failed", e)));
      else await write;
    } catch (e) {
      console.error("go: blob write failed", e);
    }
  }

  // 2026-12-15: no browser identity + scripted UA (or IP velocity) changes only which event is
  // captured (go_scanner_hit below, normal go_click/buy_click suppressed further down). The
  // response itself is untouched: bot UAs keep today's 403 (POST-only checkout hardening),
  // prefetch keeps 204, the interstitial keeps 200, gated clicks keep today's 302 + token.
  // ph_did does not rescue a bot UA from the 403.
  if (verdict.scanner) {
    await captureScannerHit(req, context, verdict, name, from, dest, url, referer);
  }

  if (bot) {
    return new Response(BOT_FORBIDDEN_BODY, {
      status: 403,
      headers: { ...noStore, "content-type": "text/plain; charset=utf-8" },
    });
  }

  if (prefetch) {
    return new Response(null, { status: 204, headers: noStore });
  }

  if (!gate) {
    const action = url.pathname + url.search;
    const label = GO_LINKS[name]?.label || "checkout";
    // 2026-12-01: log the intent when a person opens the interstitial (e.g. /go/retainer from another site);
    // the confirm POST then logs buy_click only, so one click is one go_click.
    if (req.method === "GET") {
      const ip = clientIp(req, context);
      if (kind === "human" && !verdict.scanner && !isInternalTraffic(ip, ua)) {
        const { id } = distinctIdFromRequest(req);
        const cap = captureIdentity(req, verdict.phDid, verdict.phSid, id);
        const props = goClickProperties({
          slug: name, from, dest, requestUrl: url, referer, kind: "human",
          country: context.geo?.country?.code || null, gate: "interstitial", userAgent: ua, ip, sessionId: cap.sessionId, idInfo: cap.idInfo, via: cap.via,
        });
        const send = captureGoEvents(cap.captureId, props).catch((e: unknown) => console.error("go: posthog capture failed", e));
        if (context.waitUntil) context.waitUntil(send);
        else await send;
      }
    }
    return new Response(interstitialHtml(action, label), {
      status: 200,
      headers: { ...noStore, "content-type": "text/html; charset=utf-8" },
    });
  }

  const outHeaders = new Headers(noStore);
  outHeaders.set("location", target);
  outHeaders.set("referrer-policy", "no-referrer-when-downgrade");
  outHeaders.append("set-cookie", goOkSetCookie());
  const { id, setCookie } = distinctIdFromRequest(req);
  if (setCookie) outHeaders.append("set-cookie", setCookie);

  const cap = captureIdentity(req, verdict.phDid, verdict.phSid, id);
  const properties = goClickProperties({
    slug: name,
    from,
    dest,
    requestUrl: url,
    referer,
    kind: kind === "test" ? "test" : "human",
    country: context.geo?.country?.code || null,
    gate,
    userAgent: ua,
    ip: clientIp(req, context),
    sessionId: cap.sessionId, idInfo: cap.idInfo, via: cap.via,
  });
  const internal = kind !== "human" || isInternalTraffic(properties.$ip, ua);
  if (!internal && !verdict.scanner) {
    const send = captureGoEvents(cap.captureId, properties).catch((e: unknown) => console.error("go: posthog capture failed", e));
    if (context.waitUntil) context.waitUntil(send);
    else await send;
  }
  if (clickToken) {
    const utms: Record<string, string> = {};
    for (const [k, v] of Object.entries(properties)) {
      if (/^utm_[a-z0-9_]+$/.test(k) && typeof v === "string" && v) utms[k] = v;
    }
    const save = saveClick(getStore({ name: TOKEN_STORE, consistency: "strong" }) as unknown as BlobLike, {
      token: clickToken,
      distinct_id: cap.captureId,
      session_id: properties.$session_id ?? null,
      slug: name,
      from,
      ts: new Date().toISOString(),
      internal,
      utms,
    }).catch((e: unknown) => console.error("go: click token save failed", e));
    if (context.waitUntil) context.waitUntil(save);
    else await save;
  }

  return new Response(null, {
    status: 302,
    headers: outHeaders,
  });
};

async function triage(req: Request, context: Context, url: URL, referer: string, from: string, verdict: ScannerVerdict): Promise<Response> {
  const ua = req.headers.get("user-agent") || "";
  const { kind } = classifyUa(ua);
  const headers = new Headers(noStore);
  headers.set("location", TRIAGE_SCHEDULE_URL);
  // 2026-12-15: scanner hits keep today's triage 302 (bots already got it here), capture go_scanner_hit only.
  if (verdict.scanner) {
    await captureScannerHit(req, context, verdict, "triage", from, new URL(TRIAGE_SCHEDULE_URL), url, referer);
    // Keep the ah_go_id cookie today's human triage capture sets, so the next visit carries an identity.
    if (req.method === "GET" && !isPrefetch(req) && kind === "human" && !isInternalTraffic(clientIp(req, context), ua)) {
      const { setCookie } = distinctIdFromRequest(req);
      if (setCookie) headers.append("set-cookie", setCookie);
    }
    return new Response(null, { status: 302, headers });
  }
  if (req.method === "GET" && !isPrefetch(req) && kind === "human") {
    const ip = clientIp(req, context);
    if (!isInternalTraffic(ip, ua)) {
      const { id, setCookie } = distinctIdFromRequest(req);
      if (setCookie) headers.append("set-cookie", setCookie);
      const cap = captureIdentity(req, verdict.phDid, verdict.phSid, id);
      const properties = goClickProperties({
        slug: "triage",
        from,
        dest: new URL(TRIAGE_SCHEDULE_URL),
        requestUrl: url,
        referer,
        kind: "human",
        country: context.geo?.country?.code || null,
        gate: "triage",
        userAgent: ua,
        ip,
        sessionId: cap.sessionId, idInfo: cap.idInfo, via: cap.via,
      });
      properties.cta = "triage";
      const send = captureGoEvents(cap.captureId, properties).catch((e: unknown) => console.error("go: posthog capture failed", e));
      if (context.waitUntil) context.waitUntil(send);
      else await send;
    }
  }
  return new Response(null, { status: 302, headers });
}

export const config: Config = {
  path: "/go/:name",
  method: ["GET", "POST"],
};

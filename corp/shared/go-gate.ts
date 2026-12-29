// Bot gate and click-analytics helpers for agenthiveinc.com/go/<name>.
// Bot list matches firstdeploy.ai's live /go function (BOT_RE + empty UA).
// TEST_RE stays AgentHive-specific (ah-clicktest), parallel to fd-clicktest.
//
// Tight gate (2026-11-23): a non-bot request 302s only with a same-site
// Referer or a JS-set ah_go_ok cookie (or a POST confirm from the interstitial).
// Otherwise the buyer gets an HTML click-through page. Bot UAs still 403.

export const POSTHOG_KEY = "phc_y9BPZxQLpF7FviUKN6JSBqSUD7fcnwXuXzHzDQ8asLjv";
export const POSTHOG_HOST = "https://us.i.posthog.com";
export const POSTHOG_PROJECT = "598301";
export const POSTHOG_COOKIE = `ph_${POSTHOG_KEY}_posthog`;
export const ANON_COOKIE = "ah_go_id";
export const GO_OK_COOKIE = "ah_go_ok";
export const GO_OK_COOKIE_VALUE = "1";
// 2026-12-01: 500ms aborted real sends from the edge (e.g. /go/retainer views with 0 go_click); waitUntil keeps it off the response path.
export const POSTHOG_TIMEOUT_MS = 2500;
export const GO_LIB = "agenthive-go";
// 2026-12-02: bumped (the 12/01 stitch shipped without a version bump, so events still read 2026-11-27).
// 2026-12-15: bumped for the ph_did/ph_sid query stitch (via=client_stitched) and go_scanner_hit capture.
export const GO_LIB_VERSION = "2026-12-15";

// Same regex as firstdeploy.ai netlify/functions/go.mjs, including "quora link".
export const BOT_RE =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|skype|curl|wget|python|httpx|aiohttp|go-http|java\/|okhttp|axios|node-fetch|undici|headless|phantom|puppeteer|playwright|lighthouse|pagespeed|monitor|uptime|scan|check|validator|feed|fetch|archiver|semrush|ahrefs|mj12|dotbot|petalbot|bytespider|gptbot|claude|perplexity|chatgpt|oai-search|google-extended|bingpreview/i;
export const TEST_RE = /ah-clicktest/i;

// 2026-12-15: scripted clients that sweep /go/* without a browser session behind them.
// Checked only when the request carries no client distinct_id (see hasClientDistinctId);
// a hit captures go_scanner_hit instead of go_click/triage_click. Response status is unchanged.
export const SCANNER_UA_RE = /Lightpanda|HeadlessChrome|python-requests|curl|Go-http|node-fetch/i;

export const BOT_FORBIDDEN_BODY = "Checkout links open for people, not bots.";

export type GoGate = "referer" | "cookie" | "confirm" | "direct" | "interstitial";

export function isPrefetch(req: Request): boolean {
  return /prefetch|prerender/i.test(
    (req.headers.get("sec-purpose") || "") + (req.headers.get("purpose") || "") + (req.headers.get("x-moz") || ""),
  );
}

export function classifyUa(ua: string): { test: boolean; bot: boolean; kind: "test" | "bot" | "human" } {
  const test = TEST_RE.test(ua);
  const bot = !test && (!ua || BOT_RE.test(ua));
  const kind = test ? "test" : bot ? "bot" : "human";
  return { test, bot, kind };
}

// 2026-11-27: our own traffic (box WARP egress + QA user agents) never goes to PostHog.
// 2026-12-01: plus known scanner / internal UAs and the default Playwright iPhone UA (iOS 13.2.3).
export const INTERNAL_UA_RE = /shipcheck|headlesschrome|fd-clicktest|ah-clicktest|curl\/|owner-security-review|agenthivesalesread|respondent-domainsecurity|iphone os 13_2_3/i;
/** Box WARP egress ranges only (our own QA machines), independent of user agent. */
export function isInternalIp(ip: string | null | undefined): boolean {
  const addr = String(ip || "").trim().toLowerCase();
  return addr.startsWith("104.28.") || addr.startsWith("2a09:bac");
}
export function isInternalTraffic(ip: string | null | undefined, ua: string): boolean {
  if (isInternalIp(ip)) return true;
  return INTERNAL_UA_RE.test(ua || "");
}

// 2026-11-27: people who open /go/sprint straight from X or an email skip the
// "Continue to checkout" page (bots are still 403'd before this runs).
export const DIRECT_SKIP_SLUGS = new Set(["sprint"]);
const DIRECT_UTM_SOURCES = new Set(["x", "twitter", "email", "e-mail", "newsletter"]);
const DIRECT_REFERER_RE =
  /(^|\.)(t\.co|x\.com|twitter\.com|mail\.google\.com|outlook\.live\.com|outlook\.office\.com|outlook\.office365\.com|mail\.yahoo\.com|mail\.aol\.com|mail\.proton\.me|mail\.zoho\.com|fastmail\.com|mail\.superhuman\.com|icloud\.com)$/i;
export function isDirectFromXOrEmail(requestUrl: URL, referer: string): boolean {
  const utm = (requestUrl.searchParams.get("utm_source") || "").trim().toLowerCase();
  if (DIRECT_UTM_SOURCES.has(utm)) return true;
  if (!referer) return false;
  try {
    const r = new URL(referer);
    return DIRECT_REFERER_RE.test(r.hostname.replace(/\.$/, ""));
  } catch {
    return false;
  }
}

function cookieValue(header: string, name: string): string {
  const parts = header.split(/;\s*/);
  const prefix = name + "=";
  for (const part of parts) {
    if (part.startsWith(prefix)) return part.slice(prefix.length);
  }
  return "";
}

export function hasGoOkCookie(req: Request): boolean {
  const raw = decodeURIComponent(cookieValue(req.headers.get("cookie") || "", GO_OK_COOKIE)).trim();
  return raw === GO_OK_COOKIE_VALUE || raw === "1" || raw === "true";
}

export function goOkSetCookie(): string {
  return `${GO_OK_COOKIE}=${GO_OK_COOKIE_VALUE}; Path=/; Secure; SameSite=Lax; Max-Age=1800`;
}

/** agenthiveinc.com and its subdomains, plus this site's Netlify prod and deploy-preview hosts. */
export function isHiveHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/\.$/, "");
  if (/(^|\.)agenthiveinc\.com$/i.test(h)) return true;
  if (h === "dashing-cascaron-ddd950.netlify.app") return true;
  if (h.endsWith("--dashing-cascaron-ddd950.netlify.app")) return true;
  return false;
}

/** Our own sister sites. A click from one of these counts as first-party (no interstitial); bots are still 403'd by UA. */
const FIRST_PARTY_REFERER_HOSTS = new Set(["firstdeploy.ai", "www.firstdeploy.ai", "book.firstdeploy.ai"]);

export function isSameSiteReferer(referer: string, requestUrl: URL): boolean {
  if (!referer) return false;
  try {
    const r = new URL(referer);
    if (r.protocol !== "http:" && r.protocol !== "https:") return false;
    const rh = r.hostname.toLowerCase().replace(/\.$/, "");
    const hh = requestUrl.hostname.toLowerCase().replace(/\.$/, "");
    if (rh === hh) return true;
    if (isHiveHost(rh) && isHiveHost(hh)) return true;
    return FIRST_PARTY_REFERER_HOSTS.has(rh) && isHiveHost(hh);
  } catch {
    return false;
  }
}

export function resolveGoGate(req: Request, requestUrl: URL, slug = ""): GoGate | null {
  if (req.method === "POST") return "confirm";
  if (hasGoOkCookie(req)) return "cookie";
  const referer = req.headers.get("referer") || "";
  if (isSameSiteReferer(referer, requestUrl)) return "referer";
  if (DIRECT_SKIP_SLUGS.has(slug) && isDirectFromXOrEmail(requestUrl, referer)) return "direct";
  return null;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** HTML fallback when a human UA arrives with no same-site Referer and no ah_go_ok cookie. */
export function interstitialHtml(actionUrl: string, label: string): string {
  const action = escapeHtml(actionUrl);
  const title = escapeHtml(label || "checkout");
  const cookieJs = JSON.stringify(`${GO_OK_COOKIE}=${GO_OK_COOKIE_VALUE}; Path=/; Secure; SameSite=Lax; Max-Age=1800`);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>Continue to checkout</title>
  <style>
    body{font-family:system-ui,sans-serif;background:#14110e;color:#f5f1e8;margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center}
    main{max-width:28rem;padding:2rem;text-align:center}
    h1{font-size:1.35rem;margin:0 0 .75rem}
    p{margin:0 0 1.25rem;line-height:1.45;color:#d9d2c5}
    button{appearance:none;border:0;background:#e4b84a;color:#1a1204;font:inherit;font-weight:650;padding:.8rem 1.2rem;border-radius:.4rem;cursor:pointer}
    button:hover{background:#ffd56a}
  </style>
</head>
<body>
  <main>
    <h1>Continue to checkout</h1>
    <p>One more click confirms this is you, then we will send you to ${title}.</p>
    <form method="POST" action="${action}" id="go-confirm">
      <button type="submit">Continue to checkout</button>
    </form>
  </main>
  <script>
    document.getElementById("go-confirm").addEventListener("submit", function () {
      document.cookie = ${cookieJs};
    });
  </script>
</body>
</html>
`;
}

function distinctFromPosthogCookie(raw: string): string {
  if (!raw) return "";
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as { distinct_id?: unknown };
    const id = String(parsed?.distinct_id || "").trim();
    return id.slice(0, 200);
  } catch {
    return "";
  }
}

// 2026-12-01 identity stitch: at click time ph.js sets a 2-minute first-party cookie
// ph_stitch=<distinct_id>|<session_id>[|<click_id>] (Path=/go). Ids never go in the redirect URL.
// 2026-12-02: optional third part = the click id the browser also put on its client-side go_click / triage_click,
// so analysts can pair the client event with the server event of the same click.
const STITCH_ID_RE = /^[A-Za-z0-9_$.:@+-]{6,200}$/;
const CLICK_ID_RE = /^[A-Za-z0-9_-]{6,40}$/;
export function stitchIds(req: Request): { did: string | null; sid: string | null; cid: string | null } {
  try {
    const raw = cookieValue(req.headers.get("cookie") || "", "ph_stitch");
    if (!raw) return { did: null, sid: null, cid: null };
    const [did = "", sid = "", cid = ""] = decodeURIComponent(raw).split("|").map((x) => x.trim());
    return {
      did: STITCH_ID_RE.test(did) ? did : null,
      sid: STITCH_ID_RE.test(sid) ? sid : null,
      cid: CLICK_ID_RE.test(cid) ? cid : null,
    };
  } catch {
    return { did: null, sid: null, cid: null };
  }
}

export type IdInfo = { stitched: boolean; source: "stitch" | "ph_cookie" | "anon" | "query"; clickId: string | null };

// 2026-12-15: ph.js also appends ph_did/ph_sid query params at click time (posthog.get_distinct_id() /
// get_session_id()), so the /go handler can stitch even when the ph_stitch cookie is unavailable
// (e.g. third-party cookie blocking). Params are validated with the same id shape as the cookie;
// anything else is treated as absent. Ids are never forwarded to the redirect destination.
export function phIdsFromUrl(url: URL): { did: string | null; sid: string | null } {
  const didRaw = (url.searchParams.get("ph_did") || "").trim();
  const sidRaw = (url.searchParams.get("ph_sid") || "").trim();
  return {
    did: STITCH_ID_RE.test(didRaw) ? didRaw : null,
    sid: STITCH_ID_RE.test(sidRaw) ? sidRaw : null,
  };
}

/** Where the server-side click got its identity: the ph_stitch cookie, the PostHog cookie, or an anonymous id. */
export function idInfoFromRequest(req: Request): IdInfo {
  const st = stitchIds(req);
  if (st.did) return { stitched: true, source: "stitch", clickId: st.cid };
  const header = req.headers.get("cookie") || "";
  if (distinctFromPosthogCookie(cookieValue(header, POSTHOG_COOKIE))) return { stitched: false, source: "ph_cookie", clickId: null };
  return { stitched: false, source: "anon", clickId: null };
}

export function sessionIdFromRequest(req: Request): string | null {
  const stitched = stitchIds(req).sid;
  if (stitched) return stitched;
  const raw = cookieValue(req.headers.get("cookie") || "", POSTHOG_COOKIE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as { $sesid?: unknown; session_id?: unknown };
    const sesid = parsed?.$sesid;
    if (Array.isArray(sesid) && sesid.length >= 2) {
      const id = String(sesid[1] || "").trim();
      if (id) return id.slice(0, 200);
    }
    const sid = String(parsed?.session_id || "").trim();
    return sid ? sid.slice(0, 200) : null;
  } catch {
    return null;
  }
}

export function distinctIdFromRequest(req: Request): { id: string; setCookie: string | null } {
  const stitched = stitchIds(req).did;
  if (stitched) return { id: stitched, setCookie: null };
  const header = req.headers.get("cookie") || "";
  const fromPh = distinctFromPosthogCookie(cookieValue(header, POSTHOG_COOKIE));
  if (fromPh) return { id: fromPh, setCookie: null };
  const fromAnon = decodeURIComponent(cookieValue(header, ANON_COOKIE)).trim().slice(0, 200);
  if (fromAnon) return { id: fromAnon, setCookie: null };
  const id = typeof crypto !== "undefined" && crypto.randomUUID ? `anon_${crypto.randomUUID()}` : `anon_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  const setCookie = `${ANON_COOKIE}=${encodeURIComponent(id)}; Path=/; Secure; SameSite=Lax; Max-Age=31536000`;
  return { id, setCookie };
}

/**
 * True when this request carries a real browser identity: a ph_did query stitch, the
 * 2-minute ph_stitch cookie, the PostHog cookie, or our own ah_go_id cookie from an
 * earlier /go redirect. A freshly generated anon id does not count. Scanner filtering
 * (scanner UA / IP velocity) only applies when this is false.
 */
export function hasClientDistinctId(req: Request, phDid: string | null): boolean {
  if (phDid) return true;
  if (stitchIds(req).did) return true;
  const header = req.headers.get("cookie") || "";
  if (distinctFromPosthogCookie(cookieValue(header, POSTHOG_COOKIE))) return true;
  return decodeURIComponent(cookieValue(header, ANON_COOKIE)).trim().length > 0;
}

// 2026-12-15 IP velocity: 3+ different /go slugs from one IP within 30s and no browser
// identity reads as a scanner sweep. Best effort: one small Blobs key per IP (hashed, no
// raw IP in the key), pruned on every access since this SDK has no per-key TTL. Concurrent
// hits can race the read-modify-write and undercount; when Blobs is unavailable the
// in-memory map below covers this instance only.
export const VELOCITY_WINDOW_MS = 30_000;
export const VELOCITY_DISTINCT_SLUGS = 3;

export interface GoHitStore {
  get(key: string, opts?: { type: "json" }): Promise<unknown>;
  setJSON(key: string, value: unknown, opts?: { onlyIfNew?: boolean }): Promise<unknown>;
}

type SlugHit = { slug: string; ts: number };
const hitMemory = new Map<string, SlugHit[]>();

function hashIp(ip: string): string {
  let h1 = 5381;
  let h2 = 52711;
  for (let i = 0; i < ip.length; i++) {
    const c = ip.charCodeAt(i);
    h1 = ((h1 * 33) ^ c) >>> 0;
    h2 = ((h2 * 31) ^ c) >>> 0;
  }
  return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
}

export function goVelocityKey(ip: string): string {
  return `ip/${hashIp(ip)}`;
}

function recordHit(prev: SlugHit[], slug: string, nowMs: number): { hits: SlugHit[]; scanner: boolean } {
  const hits = [...prev.filter((h) => nowMs - h.ts < VELOCITY_WINDOW_MS), { slug, ts: nowMs }];
  return { hits, scanner: new Set(hits.map((h) => h.slug)).size >= VELOCITY_DISTINCT_SLUGS };
}

function validHits(raw: unknown): SlugHit[] {
  const hits = (raw as { hits?: unknown } | null)?.hits;
  if (!Array.isArray(hits)) return [];
  return hits.filter(
    (h): h is SlugHit =>
      !!h && typeof (h as SlugHit).slug === "string" && typeof (h as SlugHit).ts === "number" && Number.isFinite((h as SlugHit).ts),
  );
}

/** Record one /go hit for this IP; true when it is the 3rd+ distinct slug inside the window. */
export async function recordIpSlugHit(
  store: GoHitStore | null,
  ip: string,
  slug: string,
  nowMs: number = Date.now(),
): Promise<boolean> {
  const key = goVelocityKey(ip);
  if (store) {
    try {
      const { hits, scanner } = recordHit(validHits(await store.get(key, { type: "json" })), slug, nowMs);
      try {
        await store.setJSON(key, { hits });
      } catch {
        // The verdict above still stands; a failed write just loses this hit.
      }
      return scanner;
    } catch {
      // Blobs unavailable (or a test double without get): fall through to memory.
    }
  }
  const { hits, scanner } = recordHit(hitMemory.get(key) ?? [], slug, nowMs);
  hitMemory.set(key, hits);
  return scanner;
}

export function incomingUtms(url: URL): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of url.searchParams.entries()) {
    if (/^utm_[a-z0-9_]+$/i.test(key) && value) out[key.toLowerCase()] = value.slice(0, 200);
  }
  return out;
}

export function destinationUtms(dest: URL): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of dest.searchParams.entries()) {
    if (/^utm_[a-z0-9_]+$/i.test(key) && value) out[key.toLowerCase()] = value.slice(0, 200);
  }
  return out;
}

export type GoClickProperties = {
  slug: string;
  from: string;
  destination_host: string;
  destination: string;
  href: string;
  client_reference_id: string | null;
  referer: string;
  kind: "human" | "test" | "bot";
  via: "server_go" | "client_stitched";
  source: "server";
  id_stitched: boolean;
  id_source: string;
  client_click_id: string | null;
  site: string;
  project: string;
  country?: string | null;
  bot_verdict: "human" | "test" | "bot";
  gate: GoGate | "triage" | "scanner";
  $lib: string;
  $lib_version: string;
  $source: string;
  $current_url: string;
  $referrer: string;
  $host: string;
  $pathname: string;
  $raw_user_agent: string;
  $ip?: string | null;
  $session_id?: string | null;
  price?: number | null;
  price_currency?: string;
  billing?: string | null;
  [key: string]: string | number | boolean | null | undefined;
};

/** Advertised price per /go slug (mirrors GO_LINKS labels + buy-link-helper). Null when the slug has no fixed price. */
export const GO_PRICES: Record<string, { price: number; billing: "once" | "month" }> = {
  sprint: { price: 2500, billing: "once" },
  retainer: { price: 3500, billing: "month" },
  triage: { price: 0, billing: "once" },
  "burn-book": { price: 750, billing: "once" },
  deposit: { price: 625, billing: "once" },
  pack: { price: 625, billing: "once" },
  "pq-snapshot": { price: 149, billing: "once" },
  "pq-plan": { price: 1500, billing: "once" },
  "pq-monitor": { price: 149, billing: "month" },
  "security-review": { price: 2500, billing: "once" },
  "pq-addon": { price: 750, billing: "once" },
  "readiness-check": { price: 249, billing: "once" },
  "readiness-tabletop": { price: 1500, billing: "once" },
  "tailnet-review": { price: 99, billing: "once" },
  "tailnet-lockdown": { price: 399, billing: "once" },
  "claude-cleanup": { price: 99, billing: "once" },
  "booking-setup": { price: 100, billing: "once" },
  "booking-monthly": { price: 10, billing: "month" },
  "first-workflow": { price: 97, billing: "once" },
  "indexme-pro": { price: 19.99, billing: "once" },
  "indexme-studio": { price: 29.99, billing: "once" },
  "ainexus-tier2": { price: 6500, billing: "once" },
};

export function goClickProperties(opts: {
  slug: string;
  from: string;
  dest: URL;
  requestUrl: URL;
  referer: string;
  kind: "human" | "test" | "bot";
  country?: string | null;
  gate: GoGate | "triage" | "scanner";
  userAgent?: string;
  ip?: string | null;
  sessionId?: string | null;
  idInfo?: IdInfo;
  /** 2026-12-15: "client_stitched" when this capture uses the ph_did/ph_sid query stitch. */
  via?: "server_go" | "client_stitched";
}): GoClickProperties {
  const destUtms = destinationUtms(opts.dest);
  const reqUtms = incomingUtms(opts.requestUrl);
  const cref = opts.dest.searchParams.get("client_reference_id");
  return {
    slug: opts.slug,
    from: opts.from,
    destination_host: opts.dest.host,
    destination: opts.dest.toString(),
    href: opts.dest.origin + opts.dest.pathname,
    client_reference_id: cref,
    referer: opts.referer.slice(0, 500),
    kind: opts.kind,
    via: opts.via ?? "server_go",
    // 2026-12-02: the server /go capture is tagged source=server; the browser capture in ph.js is source=client.
    source: "server",
    id_stitched: opts.idInfo?.stitched ?? false,
    id_source: opts.idInfo?.source ?? "anon",
    client_click_id: opts.idInfo?.clickId ?? null,
    site: "agenthiveinc.com",
    project: POSTHOG_PROJECT,
    country: opts.country ?? null,
    product: opts.slug,
    price: GO_PRICES[opts.slug]?.price ?? null,
    price_currency: "USD",
    billing: GO_PRICES[opts.slug]?.billing ?? null,
    page: opts.requestUrl.pathname,
    bot_verdict: opts.kind,
    gate: opts.gate,
    $lib: GO_LIB,
    $lib_version: GO_LIB_VERSION,
    $source: "server_go",
    $current_url: opts.requestUrl.toString().slice(0, 1000),
    $referrer: opts.referer.slice(0, 500),
    $host: opts.requestUrl.host,
    $pathname: opts.requestUrl.pathname,
    $raw_user_agent: (opts.userAgent || "").slice(0, 400),
    $ip: opts.ip ?? null,
    $session_id: opts.sessionId ?? null,
    // 2026-12-07: go_click / triage_click without a valid ph_stitch cookie (no browser session behind it) are tagged bot=true.
    // The redirect itself is unchanged. The confirm POST (buy_click) is not tagged: the stitch cookie is gone by then.
    ...(opts.gate === "confirm" ? {} : { bot: !opts.idInfo?.stitched }),
    // Destination UTMs (what we stamp on the 302) win; incoming utm_* still pass through if unset.
    ...reqUtms,
    ...destUtms,
  };
}

type CaptureFetch = (input: string, init: RequestInit) => Promise<unknown>;

/**
 * 2026-11-27: buy_click only for the real confirm click (POST from the
 * "Continue to checkout" page). Every other server hit is go_click only.
 */
export function goEventNames(gate: GoGate | "triage" | "scanner"): string[] {
  if (gate === "triage") return ["go_click", "triage_click"];
  // 2026-12-01: the interstitial view already logged go_click, so the confirm POST logs buy_click only.
  return gate === "confirm" ? ["buy_click"] : ["go_click"];
}

export async function captureGoEvents(
  distinctId: string,
  properties: GoClickProperties,
  fetchImpl: CaptureFetch = fetch,
  timeoutMs = POSTHOG_TIMEOUT_MS,
  events: string[] = goEventNames(properties.gate),
): Promise<void> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const now = new Date().toISOString();
  // $process_person_profile stitches this to the browser person when we
  // reused the ph_* cookie distinct_id. $ip + $raw_user_agent let PostHog's
  // own bot detection judge the client, not the Netlify function's UA.
  // bot_verdict / gate / via stay queryable even if traffic_type is Automation.
  const eventProps = {
    ...properties,
    $lib: GO_LIB,
    $lib_version: GO_LIB_VERSION,
    $source: "server_go",
    distinct_id: distinctId,
    $process_person_profile: true,
  };
  const shared = {
    distinct_id: distinctId,
    properties: eventProps,
    timestamp: now,
  };
  try {
    await fetchImpl(`${POSTHOG_HOST}/batch/`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        // Do not spoof a browser UA on the capture request; the client UA is in $raw_user_agent.
      },
      body: JSON.stringify({
        api_key: POSTHOG_KEY,
        batch: events.map((event) => ({ event, ...shared })),
      }),
      signal: ctrl.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

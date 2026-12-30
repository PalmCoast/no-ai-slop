import { afterEach, describe, expect, it, vi } from "vitest";

// No `get` on the double: recordIpSlugHit falls back to its in-memory map,
// which is what the handler-level velocity test exercises.
vi.mock("@netlify/blobs", () => ({
  getStore: () => ({ setJSON: () => Promise.resolve() }),
}));
import handler from "../netlify/functions/go";
import { goTarget, GO_LINKS } from "../shared/go-links";
import {
  BOT_FORBIDDEN_BODY,
  GO_OK_COOKIE,
  phIdsFromUrl,
  recordIpSlugHit,
  SCANNER_UA_RE,
  VELOCITY_DISTINCT_SLUGS,
  VELOCITY_WINDOW_MS,
  type GoHitStore,
} from "../shared/go-gate";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { TRIAGE_SCHEDULE_URL } from "../shared/brand";

const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const SITE_REFERER = "https://agenthiveinc.com/consult";
const PH_DID = "0193abc-def01";
const PH_SID = "0193sess-0001";

// Drop the random paid-stitch click token so locations compare against goTarget exactly.
const noTok = (v: string | null): string | null =>
  v === null ? v : v.replace(/(client_reference_id=[A-Za-z0-9-]*(?:_[A-Za-z0-9-]+)*?)_[a-f0-9]{16}(?=&|$)/, "$1");

type WaitFn = (p: Promise<unknown>) => void;
function context(name: string, waits?: Promise<unknown>[]): { params: { name: string }; geo: { country?: { code: string } }; waitUntil: WaitFn } {
  return {
    params: { name },
    geo: { country: { code: "US" } },
    waitUntil: (p) => {
      waits?.push(p);
    },
  };
}
function req(path: string, init: RequestInit = {}): Request {
  return new Request(`https://agenthiveinc.com${path}`, init);
}
type BatchEvent = { event: string; distinct_id: string; properties: Record<string, unknown> };
function sentBatch(fetchMock: ReturnType<typeof vi.fn>, call = 0): BatchEvent[] {
  const [, init] = fetchMock.mock.calls[call] as [string, RequestInit];
  return (JSON.parse(String(init.body)) as { batch: BatchEvent[] }).batch;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("2026-12-15 ph_did/ph_sid query stitch", () => {
  it("reads valid ids and ignores malformed or short ones", () => {
    expect(phIdsFromUrl(new URL(`https://agenthiveinc.com/go/sprint?ph_did=${PH_DID}&ph_sid=${PH_SID}`))).toEqual({ did: PH_DID, sid: PH_SID });
    expect(phIdsFromUrl(new URL("https://agenthiveinc.com/go/sprint"))).toEqual({ did: null, sid: null });
    expect(phIdsFromUrl(new URL("https://agenthiveinc.com/go/sprint?ph_did=abc&ph_sid=x"))).toEqual({ did: null, sid: null });
    expect(phIdsFromUrl(new URL("https://agenthiveinc.com/go/sprint?ph_did=%3Cscript%3E"))).toEqual({ did: null, sid: null });
  });

  it("simulated browser click: one stitched go_click on the ph_did, ids never leak to Stripe", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await handler(
      req(`/go/burn-book?ph_did=${PH_DID}&ph_sid=${PH_SID}`, { headers: { "user-agent": BROWSER_UA, referer: SITE_REFERER } }),
      context("burn-book", waits) as never,
    );
    await Promise.all(waits);
    expect(res.status).toBe(302);
    const location = res.headers.get("location")!;
    expect(noTok(location)).toBe(goTarget("burn-book", "consult"));
    expect(location).not.toContain("ph_did");
    expect(location).not.toContain("ph_sid");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const batch = sentBatch(fetchMock);
    expect(batch.map((e) => e.event)).toEqual(["go_click"]);
    expect(batch[0].distinct_id).toBe(PH_DID);
    expect(batch[0].properties.distinct_id).toBe(PH_DID);
    expect(batch[0].properties.$session_id).toBe(PH_SID);
    expect(batch[0].properties.via).toBe("client_stitched");
    expect(batch[0].properties.id_stitched).toBe(true);
    expect(batch[0].properties.id_source).toBe("query");
    expect(batch[0].properties.bot).toBe(false);
    expect(batch[0].properties.slug).toBe("burn-book");
    expect(batch[0].properties.gate).toBe("referer");
  });

  it("stitched /go/triage fires go_click + triage_click on the ph_did", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await handler(
      req(`/go/triage?from=home-hero&ph_did=${PH_DID}&ph_sid=${PH_SID}`, { headers: { "user-agent": BROWSER_UA } }),
      context("triage", waits) as never,
    );
    await Promise.all(waits);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(TRIAGE_SCHEDULE_URL);
    const batch = sentBatch(fetchMock);
    expect(batch.map((e) => e.event)).toEqual(["go_click", "triage_click"]);
    for (const ev of batch) {
      expect(ev.distinct_id).toBe(PH_DID);
      expect(ev.properties.$session_id).toBe(PH_SID);
      expect(ev.properties.via).toBe("client_stitched");
    }
  });

  it("stitched interstitial view keeps today's 200 and logs via=client_stitched", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await handler(
      req(`/go/burn-book?ph_did=${PH_DID}&ph_sid=${PH_SID}`, { headers: { "user-agent": BROWSER_UA } }),
      context("burn-book", waits) as never,
    );
    await Promise.all(waits);
    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
    const batch = sentBatch(fetchMock);
    expect(batch.map((e) => e.event)).toEqual(["go_click"]);
    expect(batch[0].distinct_id).toBe(PH_DID);
    expect(batch[0].properties.via).toBe("client_stitched");
    expect(batch[0].properties.gate).toBe("interstitial");
  });

  it("ph_did does not rescue a bot UA: curl + forged ph_did still 403s with no capture", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const res = await handler(
      req(`/go/burn-book?ph_did=${PH_DID}&ph_sid=${PH_SID}`, { headers: { "user-agent": "curl/8.5.0", referer: SITE_REFERER } }),
      context("burn-book") as never,
    );
    expect(res.status).toBe(403);
    expect(res.headers.get("location")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("2026-12-15 scanner filtering", () => {
  it("matches the scripted-client UAs and not browsers or preview bots", () => {
    for (const ua of [
      "Lightpanda/1.0",
      "Mozilla/5.0 HeadlessChrome/131.0.0.0",
      "python-requests/2.32.3",
      "curl/8.5.0",
      "Go-http-client/1.1",
      "node-fetch/1.0",
    ]) {
      expect(SCANNER_UA_RE.test(ua), ua).toBe(true);
    }
    expect(SCANNER_UA_RE.test(BROWSER_UA)).toBe(false);
    expect(SCANNER_UA_RE.test("Googlebot/2.1")).toBe(false);
    expect(SCANNER_UA_RE.test("Twitterbot/1.0")).toBe(false);
  });

  it("curl with no ids on a Stripe slug: today's bot 403 unchanged, go_scanner_hit only", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await handler(req("/go/burn-book", { headers: { "user-agent": "curl/8.5.0" } }), context("burn-book", waits) as never);
    await Promise.all(waits);
    // Status is exactly today's bot gate (POST-only checkout hardening); only the event changes.
    expect(res.status).toBe(403);
    expect(res.headers.get("location")).toBeNull();
    expect(await res.text()).toBe(BOT_FORBIDDEN_BODY);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const batch = sentBatch(fetchMock);
    expect(batch.map((e) => e.event)).toEqual(["go_scanner_hit"]);
    expect(batch[0].properties.slug).toBe("burn-book");
    expect(batch[0].properties.ua).toBe("curl/8.5.0");
    expect(batch[0].properties.reason).toBe("scanner_ua");
    expect(batch[0].properties.gate).toBe("scanner");
    expect(batch[0].properties.bot).toBe(true);
  });

  it("curl with a malformed ph_did is still a scanner hit", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await handler(
      req("/go/burn-book?ph_did=abc", { headers: { "user-agent": "curl/8.5.0" } }),
      context("burn-book", waits) as never,
    );
    await Promise.all(waits);
    expect(res.status).toBe(403);
    expect(sentBatch(fetchMock).map((e) => e.event)).toEqual(["go_scanner_hit"]);
  });

  it("scanner UA on /go/triage keeps today's 302 and captures go_scanner_hit only", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await handler(
      req("/go/triage", { headers: { "user-agent": "HeadlessChrome/131.0.0.0" } }),
      context("triage", waits) as never,
    );
    await Promise.all(waits);
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(TRIAGE_SCHEDULE_URL);
    const batch = sentBatch(fetchMock);
    expect(batch.map((e) => e.event)).toEqual(["go_scanner_hit"]);
    expect(batch[0].properties.slug).toBe("triage");
    expect(batch[0].properties.reason).toBe("scanner_ua");
  });

  it("scanner UA on a page slug keeps today's 301 and captures go_scanner_hit only", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const res = await handler(req("/go/ads-sprint", { headers: { "user-agent": "python-requests/2.32.3" } }), context("ads-sprint", waits) as never);
    await Promise.all(waits);
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe(goTarget("ads-sprint", "direct"));
    const batch = sentBatch(fetchMock);
    expect(batch.map((e) => e.event)).toEqual(["go_scanner_hit"]);
    expect(batch[0].properties.slug).toBe("ads-sprint");
  });

  it("non-scanner bot (Googlebot) keeps today's 403 with no capture", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const res = await handler(
      req("/go/burn-book", { headers: { "user-agent": "Googlebot/2.1", referer: SITE_REFERER } }),
      context("burn-book") as never,
    );
    expect(res.status).toBe(403);
    expect(res.headers.get("location")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("IP velocity: 1st/2nd distinct slugs capture go_click, 3rd within 30s captures go_scanner_hit only", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const waits: Promise<unknown>[] = [];
    const headers = {
      "user-agent": BROWSER_UA,
      referer: SITE_REFERER,
      cookie: `${GO_OK_COOKIE}=1`,
      "x-forwarded-for": "203.0.113.99",
    };
    const r1 = await handler(req("/go/burn-book", { headers }), context("burn-book", waits) as never);
    const r2 = await handler(req("/go/deposit", { headers }), context("deposit", waits) as never);
    const r3 = await handler(req("/go/pack", { headers }), context("pack", waits) as never);
    await Promise.all(waits);
    expect(r1.status).toBe(302);
    expect(r2.status).toBe(302);
    expect(r3.status).toBe(302);
    expect(sentBatch(fetchMock, 0).map((e) => e.event)).toEqual(["go_click"]);
    expect(sentBatch(fetchMock, 1).map((e) => e.event)).toEqual(["go_click"]);
    const third = sentBatch(fetchMock, 2);
    expect(third.map((e) => e.event)).toEqual(["go_scanner_hit"]);
    expect(third[0].properties.slug).toBe("pack");
    expect(third[0].properties.reason).toBe("ip_velocity");
    // Status/destination unchanged for a gated human-UA hit (today's 302, token minted as today);
    // only the captured event changed.
    expect(noTok(r3.headers.get("location"))).toBe(goTarget("pack", "consult"));
  });
});

describe("recordIpSlugHit", () => {
  function fakeStore(): GoHitStore & { data: Map<string, unknown> } {
    const data = new Map<string, unknown>();
    return {
      data,
      get: (key: string) => Promise.resolve(data.get(key) ?? null),
      setJSON: (key: string, value: unknown) => {
        data.set(key, value);
        return Promise.resolve({ modified: true });
      },
    };
  }

  it("flags the 3rd distinct slug inside the window, not repeats, and slides with the window", async () => {
    const store = fakeStore();
    const ip = "198.51.100.7";
    expect(VELOCITY_WINDOW_MS).toBe(30_000);
    expect(VELOCITY_DISTINCT_SLUGS).toBe(3);
    expect(await recordIpSlugHit(store, ip, "sprint", 0)).toBe(false);
    expect(await recordIpSlugHit(store, ip, "sprint", 5_000)).toBe(false);
    expect(await recordIpSlugHit(store, ip, "deposit", 10_000)).toBe(false);
    expect(await recordIpSlugHit(store, ip, "pack", 20_000)).toBe(true);
    // At 31s the t=0/5s sprint hits aged out; deposit+pack+retainer are the 3 distinct in-window.
    expect(await recordIpSlugHit(store, ip, "retainer", 31_000)).toBe(true);
    // At 51s deposit (41s old) and pack (31s old) aged out; retainer+burn-book only.
    expect(await recordIpSlugHit(store, ip, "burn-book", 51_000)).toBe(false);
  });

  it("falls back to in-memory tracking when there is no store", async () => {
    const ip = "198.51.100.200";
    const now = Date.now();
    expect(await recordIpSlugHit(null, ip, "sprint", now)).toBe(false);
    expect(await recordIpSlugHit(null, ip, "deposit", now + 1)).toBe(false);
    expect(await recordIpSlugHit(null, ip, "pack", now + 2)).toBe(true);
  });
});

describe("ph.js client stitch (2026-12-15)", () => {
  const js = readFileSync(join(__dirname, "..", "public", "ph.js"), "utf8");

  it("appends ph_did/ph_sid from get_distinct_id/get_session_id at click time on /go links", () => {
    expect(js).toContain("posthog.get_distinct_id");
    expect(js).toContain("posthog.get_session_id");
    expect(js).toContain('u.searchParams.set("ph_did", did)');
    expect(js).toContain('u.searchParams.set("ph_sid", ssid)');
    // Params are set on the /go URL before the href is rewritten for navigation.
    expect(js.indexOf('searchParams.set("ph_did"')).toBeGreaterThan(js.indexOf('u.searchParams.set("from"'));
    expect(js.indexOf('searchParams.set("ph_did"')).toBeLessThan(js.indexOf("a.href = u.toString()"));
  });

  it("leaves the link unchanged when PostHog is not loaded or the visitor opted out", () => {
    expect(js).toContain("!posthog.__loaded");
    expect(js).toContain("has_opted_out_capturing");
  });

  it("every GO_LINKS slug plus triage is a valid ph.js /go target shape", () => {
    for (const slug of [...Object.keys(GO_LINKS), "triage"]) {
      expect(/^\/go\/([a-z0-9-]+)\/?$/i.test(`/go/${slug}`), slug).toBe(true);
    }
  });
});

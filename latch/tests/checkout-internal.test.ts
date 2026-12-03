import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isInternalTraffic } from "../netlify/lib/internal";
import { handle, setStripeClientForTests } from "../netlify/lib/api";

const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const FAKE_TEST_KEY = "sk_test_checkout_gate_mock_never_live";

function mockStripe() {
  const create = vi.fn(async () => ({
    id: "cs_test_mocked_latch",
    url: "https://checkout.stripe.com/c/pay/cs_test_mocked_latch",
  }));
  const retrieve = vi.fn();
  setStripeClientForTests({
    checkout: { sessions: { create, retrieve } },
  });
  return { create, retrieve };
}

function checkoutRequest(headers: Record<string, string> = {}): Request {
  return new Request("http://127.0.0.1:5183/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: "{}",
  });
}

describe("isInternalTraffic (same as go-gate.ts)", () => {
  it("flags box WARP IPs and QA user agents as internal", () => {
    expect(isInternalTraffic("104.28.12.9", BROWSER_UA)).toBe(true);
    expect(isInternalTraffic("2a09:bac5:1234::1", BROWSER_UA)).toBe(true);
    expect(isInternalTraffic("8.8.8.8", "shipcheck/1.0")).toBe(true);
    expect(isInternalTraffic("8.8.8.8", "Mozilla/5.0 HeadlessChrome/131")).toBe(true);
    expect(isInternalTraffic("8.8.8.8", "fd-clicktest")).toBe(true);
    expect(isInternalTraffic("8.8.8.8", "ah-clicktest")).toBe(true);
    expect(isInternalTraffic("8.8.8.8", "curl/8.14.1")).toBe(true);
    expect(isInternalTraffic("8.8.8.8", BROWSER_UA)).toBe(false);
    expect(isInternalTraffic(null, BROWSER_UA)).toBe(false);
    expect(isInternalTraffic("8.8.8.8", "Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(false);
  });
});

describe("POST /api/checkout internal gate", () => {
  beforeEach(() => {
    delete process.env.STRIPE_SECRET_KEY;
    setStripeClientForTests(null);
  });

  afterEach(() => {
    delete process.env.STRIPE_SECRET_KEY;
    setStripeClientForTests(null);
  });

  it("returns {internal:true} and does not create a Stripe session for QA UAs and WARP IPs", async () => {
    process.env.STRIPE_SECRET_KEY = FAKE_TEST_KEY;
    const { create } = mockStripe();

    const cases: Record<string, string>[] = [
      { "user-agent": "ah-clicktest" },
      { "user-agent": "fd-clicktest" },
      { "user-agent": "shipcheck/1.0" },
      { "user-agent": "curl/8.14.1" },
      { "user-agent": "Mozilla/5.0 HeadlessChrome/131.0" },
      { "user-agent": BROWSER_UA, "x-nf-client-connection-ip": "104.28.5.5" },
      { "user-agent": BROWSER_UA, "x-forwarded-for": "2a09:bac5:6db0:188c::272:3e, 1.1.1.1" },
    ];

    for (const headers of cases) {
      create.mockClear();
      const res = await handle(checkoutRequest(headers));
      const body = await res.text();
      expect(res.status, JSON.stringify(headers)).toBe(200);
      expect(JSON.parse(body)).toEqual({ internal: true });
      expect(create).not.toHaveBeenCalled();
    }
  });

  it("still creates a (mocked) session for outside traffic, including outside bots", async () => {
    process.env.STRIPE_SECRET_KEY = FAKE_TEST_KEY;
    const { create } = mockStripe();

    const outside: Record<string, string>[] = [
      { "user-agent": BROWSER_UA, "x-forwarded-for": "203.0.113.10" },
      { "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "x-nf-client-connection-ip": "66.249.66.1" },
    ];

    for (const headers of outside) {
      create.mockClear();
      const res = await handle(checkoutRequest(headers));
      const body = (await res.json()) as { url?: string; demo?: boolean; internal?: boolean };
      expect(res.status, JSON.stringify(headers)).toBe(200);
      expect(body.internal).toBeUndefined();
      expect(body.demo).toBe(false);
      expect(body.url).toBe("https://checkout.stripe.com/c/pay/cs_test_mocked_latch");
      expect(create).toHaveBeenCalledTimes(1);
    }
  });
});

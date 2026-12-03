// Same internal-traffic gate as firstdeploy.ai / agenthiveinc.com go-gate.ts
// (corp/shared/go-gate.ts). Used so our box WARP egress and QA user agents
// never create a live Stripe Checkout Session. Outside traffic, including
// outside bots, is not blocked here.

export const INTERNAL_UA_RE =
  /shipcheck|headlesschrome|fd-clicktest|ah-clicktest|curl\/|owner-security-review|agenthivesalesread|respondent-domainsecurity|iphone os 13_2_3/i;

export function isInternalTraffic(ip: string | null | undefined, ua: string): boolean {
  const addr = String(ip || "").trim().toLowerCase();
  if (addr.startsWith("104.28.") || addr.startsWith("2a09:bac")) return true;
  return INTERNAL_UA_RE.test(ua || "");
}

/** Netlify client IP, same header preference as the FD/AH /go function. */
export function clientIp(req: Request): string | null {
  const f = (req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "")
    .split(",")[0]
    .trim();
  return (f || "").slice(0, 80) || null;
}

export function isInternalCheckoutRequest(req: Request): boolean {
  return isInternalTraffic(clientIp(req), req.headers.get("user-agent") || "");
}

export function internalCheckoutResponse(): Response {
  return new Response(JSON.stringify({ internal: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

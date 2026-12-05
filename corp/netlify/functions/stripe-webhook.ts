import type { Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import {
  PAID_STORE,
  TOKEN_STORE,
  handlePaidEvent,
  verifyStripeSignature,
  type BlobLike,
  type StripeEvent,
} from "../../shared/paid-stitch.ts";

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

// Stripe -> PostHog `paid`. The signing secret lives in env STRIPE_WEBHOOK_SECRET and is never logged.
export default async (req: Request) => {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  const secret = process.env.STRIPE_WEBHOOK_SECRET || "";
  if (!secret) return json(503, { error: "webhook_not_configured" });

  const raw = await req.text();
  if (!verifyStripeSignature(raw, req.headers.get("stripe-signature"), secret)) {
    return json(400, { error: "bad_signature" });
  }

  let evt: StripeEvent;
  try {
    evt = JSON.parse(raw) as StripeEvent;
  } catch {
    return json(400, { error: "bad_json" });
  }

  try {
    const result = await handlePaidEvent(evt, {
      tokens: getStore({ name: TOKEN_STORE, consistency: "strong" }) as unknown as BlobLike,
      paid: getStore({ name: PAID_STORE, consistency: "strong" }) as unknown as BlobLike,
    });
    return json(200, { received: true, ...result });
  } catch (e) {
    console.error("stripe-webhook: capture failed", (e as Error)?.message);
    return json(500, { error: "capture_failed" }); // Stripe retries; the idempotency claim was released
  }
};

export const config: Config = { path: "/api/stripe/webhook", method: ["POST", "GET"] };

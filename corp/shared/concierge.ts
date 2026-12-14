import { BRAND_URL } from "./brand.ts";
import { SERVICES } from "./commercial.ts";

/**
 * B2B reset 2026-11-24: /concierge is now the Fractional AI Ops Retainer page ($3,500/mo).
 * Constant names keep the old CONCIERGE_* prefix so existing imports and the /concierge URL stay put.
 */
/** Live Stripe Payment Link for the $3,500/mo retainer (plink_1UfPTSFJWYd4pYuxGXdMUAT3). Destination of /go/retainer. */
export const CONCIERGE_STRIPE_URL = "https://buy.stripe.com/eVq5kD3Iw4uLePbfKG2ZO1W";
/** Live CTA href. /go/retainer 302s to CONCIERGE_STRIPE_URL. */
export const CONCIERGE_GO_HREF = "/go/retainer";
export const CONCIERGE_NAME = SERVICES.retainer.name;
export const CONCIERGE_PATH = SERVICES.retainer.path;
export const CONCIERGE_URL = `${BRAND_URL}${CONCIERGE_PATH}`;
export const CONCIERGE_PRICE = SERVICES.retainer.priceLabel;
export const CONCIERGE_PRICE_AMOUNT = SERVICES.retainer.price.toFixed(2);
export const CONCIERGE_BOOK_LABEL = "Book the free 30-minute Architecture & Spend Triage";

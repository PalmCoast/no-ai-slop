import { SERVICES } from "./commercial.ts";

export const BRAND_NAME = "AgentHive Inc";
export const LEGAL_NAME = "AGENTHIVEINCCOM LLC";
export const BRAND_PLACE = "Palm Coast, Florida";
export const BRAND_URL = "https://agenthiveinc.com";
export const CONTACT_EMAIL = "daniel@agenthiveinc.com";
export const CONSULT_TEL = "+13203356186";
export const CONSULT_DISPLAY = "+1 320-335-6186";
/** Header/footer display format, matching firstdeploy.ai. Always labeled as the live AI demo line. */
export const PHONE_DISPLAY = "(320) 335-6186";
export const CONSULT_DISPLAY_SEO = "+1-320-335-6186";
/** Sitemap lastmod for PAGE_SEO routes and sitemaps.xml. Not shown in page copy. */
export const CONTENT_LASTMOD = "2026-11-30";
export const FD_NAME = "First Deploy AI";
export const FD_URL = "https://firstdeploy.ai/";
export const FD_CHECK_URL = "https://firstdeploy.ai/#check";
export const FD_CONSULT_URL = "https://firstdeploy.ai/consult";
export const HIVE_CONSULT_PATH = "/consult";
export const HIVE_CONSULT_URL = "https://agenthiveinc.com/consult";
/** B2B reset 2026-11-24: free 30-minute Architecture & Spend Triage -> $2,500 sprint (5 business days) -> $3,500/mo retainer. */
/** Free 30-minute Architecture & Spend Triage booking (Google Calendar appointment page). */
export const TRIAGE_NAME = "Architecture & Spend Triage";
/** Google Appointment Schedule. Only used as the /triage 302 target, not as a public CTA href. */
export const TRIAGE_SCHEDULE_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ08PSsZYPUrigPxN1Ax27CJh01QY8fjWo1mGYVhlX5vh0QUTqBzXF4NSNwDyLw487B8fNegD8JV";
/** Public booking CTA path. /triage 302s to TRIAGE_SCHEDULE_URL so clicks can be attributed in PostHog. */
export const BOOK_HREF = "/triage";
export const TRIAGE_URL = `${BRAND_URL}/triage`;
export function triageFrom(pathname: string, slot: string): string {
  const page = pathname === "/" ? "home" : pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "-") || "home";
  return `${page}-${slot}`;
}
export function triageLinkProps(from: string) {
  return { href: BOOK_HREF, "data-ph-cta": "triage" as const, "data-ph-from": from };
}
/** Tracked booking path (2026-11-27): /go/triage logs go_click + triage_click server-side, then 302s to TRIAGE_SCHEDULE_URL. */
export const TRIAGE_GO_HREF = "/go/triage";
export function triageGoHref(from: string): string {
  return `${TRIAGE_GO_HREF}?from=${encodeURIComponent(from)}`;
}
/** 2026-12-08: home, /consult and /concierge triage buttons open the on-site /triage page directly, keeping ?from= for lead attribution. */
export function triageDirectHref(from: string): string {
  return `${BOOK_HREF}?from=${encodeURIComponent(from)}`;
}
export function triageDirectLinkProps(from: string) {
  return { href: triageDirectHref(from), "data-ph-cta": "triage" as const, "data-ph-from": from };
}
/** 2026-12-08: no page links the /go/triage hop any more; this helper now opens /triage?from= directly. The /go/triage route itself stays. */
export function triageGoLinkProps(from: string) {
  return triageDirectLinkProps(from);
}
/** Stripe Payment Link for the $2,500 Agent Audit & Stabilization Sprint. Destination of /go/sprint. */
export const SPRINT_STRIPE_URL = "https://firstdeploy.ai/triage";
export const SPRINT_GO_HREF = "/go/sprint";
export const SPRINT_NAME = SERVICES.sprint.name;
export const SPRINT_PRICE = SERVICES.sprint.priceLabel;
export const SPRINT_PRICE_AMOUNT = SERVICES.sprint.price.toFixed(2);
export const SPRINT_BUY_LABEL = "Start with free triage";
export const SPRINT_NEXT_STEP = "After checkout, we’ll email you to arrange kickoff. The five business days start at kickoff.";
export function sprintCheckoutProps(from: string) {
  return {
    href: `${SPRINT_GO_HREF}?from=${encodeURIComponent(from)}`,
    "data-product": "sprint2500",
    "data-utm-source": "dir",
    "data-utm-medium": "page",
    "data-utm-content": from,
  };
}
export const HOME_H1 = "Done-for-you AI builds for local businesses.";
export const HOME_LEDE = "AgentHive Inc builds and runs AI automations for small and mid-size businesses, starting in Northeast Florida. First Deploy Starter is the way in.";
export const HOME_DESCRIPTION = "Done-for-you AI builds and automations for small and mid-size businesses in Northeast Florida. Start with First Deploy Starter at $397.";
export const HERO_SWARM_LINE = "Our agents swarm in the hive, if you can dream it we can build it or fix it";
export const FD_STARTER_NAME = "First Deploy Starter";
export const FD_STARTER_PRICE = "$397";
export const FD_STARTER_OFFER = "fd-starter-2027";
export const FD_STARTER_STRIPE_URL = "https://buy.stripe.com/28E4gz2Es5yPdL7gOK2ZO2w";
export const BUILD_NAME = "AgentHive Build";
export const BUILD_PRICE = "from $2,500";
export const CARE_NAME = "Monthly care";
export const CARE_PRICE = "from $500/month";
export const CALL_CTA_LABEL = "Book a free 30-minute call";
export function fdStarterCheckoutHref(page = "home"): string {
  return `${FD_STARTER_STRIPE_URL}?client_reference_id=${encodeURIComponent(`direct_agenthive_${page}`)}`;
}
export function fdStarterCheckoutProps(from: string, page = "home") {
  return {
    href: fdStarterCheckoutHref(page),
    "data-product": FD_STARTER_OFFER,
    "data-offer": FD_STARTER_OFFER,
    "data-ph-cta": "buy",
    "data-ph-from": from,
  };
}
/** Legacy names kept so older imports compile; they now point at the sprint. */
export const FD_AUDIT_STRIPE_URL = SPRINT_STRIPE_URL;
export const FD_AUDIT_URL = HIVE_CONSULT_PATH;
export const TRIAGE_CTA_LABEL = "Book a free 30-minute triage";
export const INVOICE_LINE = "Buy the sprint online or request an invoice after triage. The retainer is invoiced after the call.";
/** $625 deposit link for the Deploy Agent go-live sprint (Deploy Agent keeps its own price). */
export const FD_PACK_URL = "https://buy.stripe.com/7sY9ATenabXd7mJ7ea2ZO1i";
export const FD_CONCIERGE_URL = "https://agenthiveinc.com/concierge";
/** Retired 2026-11-26: firstdeploy.ai/deploy-agent/ 301s to /consult. Kept name so older imports compile. */
export const FD_DEPLOY_AGENT_URL = FD_CONSULT_URL;
/** Freight Ops AI Agent two-week proof page on First Deploy AI (AI visibility packet 2026-11-20). */
export const FD_FREIGHT_URL = "https://firstdeploy.ai/freight-ops-ai-agent/";
export const FD_WHAT = "a $2,500 fixed-price sprint that cuts AI agent spend and stops loops, drift and redundant runs in 5 business days";
export const FD_PRICE = "a free 30-minute Architecture & Spend Triage, then a $2,500 sprint delivered in 5 business days, then a $3,500/mo retainer";
export const FD_OFFER =
  "Start with a free 30-minute Architecture & Spend Triage. The $2,500 Agent Audit & Stabilization Sprint fixes it in 5 business days. The $3,500/mo Fractional AI Ops retainer keeps it fixed.";
export const FD_PRICE_LINE =
  "The path: a free 30-minute Architecture & Spend Triage, then the $2,500 Agent Audit & Stabilization Sprint (5 business days), then the $3,500/mo Fractional AI Ops retainer.";
/** Same path as HTML with the live links, for prerendered bodies. */
export const FD_PRICE_LINE_HTML = `The path: a <a href="${BOOK_HREF}" data-ph-cta="triage" data-ph-from="prerender">free 30-minute Architecture & Spend Triage</a>, then the <a href="${HIVE_CONSULT_PATH}">$2,500 Agent Audit &amp; Stabilization Sprint</a> (5 business days), then the <a href="/concierge">$3,500/mo Fractional AI Ops retainer</a>.`;
export const FD_PROMISE = "Fixed price, done in your accounts, with before and after numbers";
export const FD_CTA_LABEL = "See First Deploy AI";
export const BOOK_CTA_LABEL = "Book the free 30-minute Architecture & Spend Triage";
export const FREE_30_LABEL = "Free triage";
export const FD_CHECK_LABEL = "2-minute check";
export const CONSULT_RATES = "free 30-minute Architecture & Spend Triage · $2,500 sprint · $3,500/mo retainer";
export const HERO_H1 = "We build your working AI prototype before you pay a dime.";
export const HERO_WHAT =
  "Tell us the manual workflow slowing your team down. We'll build a live, functional proof-of-concept and walk you through it—zero commitment.";
export const HERO_WHY = "";
/** Build-first hero (CEO copy 2026-12-06, rule-checked by Marketing). Staged only; ships in a CEO batched deploy via Atlas. */
export const HERO_FORM_BUTTON = "Get My Free Prototype →";
export const HERO_FORM_MICRO = "Takes 30 seconds. No credit card or sales call required to start.";
export const HERO_EYEBROW = "For owner-run businesses";
export const HERO_PROOF = "70+ live AI apps in production. 14 of them run daily at a commercial earth mover.";
export const HERO_PAY_FINE = "The preview shows you the work up front. Once you approve it, the price is fixed and agreed in writing before launch work starts.";
export const REBUILD_PROOF_H = "A local product company, rebuilt in a sprint.";
export const REBUILD_PROOF_P = "We showed the owners a working preview of their new store before any money changed hands. After launch: a new theme on their real catalog, 8 new pages, a sizing quiz tested across 13,824 answer combinations, add-ons and install kits at checkout, and search basics on every key page. Paid in full on schedule.";
export const HOW_IT_WORKS = [
  { h: "Free 30-minute walkthrough.", p: "Tell us what's leaking: missed after-hours calls, a site that doesn't sell, whiteboard scheduling." },
  { h: "We build a working preview of your new setup.", p: "It runs on your products and your prices, and you can click through it on your phone." },
  { h: "You approve it, we launch it.", p: "Fixed price agreed before we start: 50% to begin, the rest as you see it go live." },
];
export const FOOTER_LINE = "AgentHive Inc · Palm Coast, FL · +1 320-335-6186 · firstdeploy.ai";
export const INDEXME_NAME = "IndexMe.lol";
export const INDEXME_URL = "https://indexme.lol/";
export const INDEXME_BLURB = "honest IndexNow indexing desk";

export const SEAT_CIRCUIT_NAME = "Seat & Circuit";
export const SEAT_CIRCUIT_URL = "https://infrastructure.agenthiveinc.com/";
export const FLICK_URL = "https://flick.firstdeploy.ai/";

/** Picks storefront: the one place for everything we sell or earn a fee on. */
export const PICKS_PATH = "/picks/";
export const PICKS_URL = `${BRAND_URL}/picks/`;
export const PICKS_LABEL = "Picks";

/** AgentHiveInc.com footer money path (B2B reset 2026-11-24). */
export const BILL_PAGE_PATH = "/send-your-bill";

export const MONEY_FOOTER_LINKS = [
  { href: BOOK_HREF, label: FREE_30_LABEL },
  { href: BILL_PAGE_PATH, label: "Send your AI bill" },
  { href: HIVE_CONSULT_PATH, label: "Sprint, $2,500" },
  { href: "/concierge", label: "Retainer, $3,500/mo" },
  { href: FD_URL, label: FD_NAME },
] as const;

/**
 * "Featured on" strip: directory listings for AgentHive Inc products (same badges as the firstdeploy.ai footer).
 */
export const FEATURED_ON = [
  { href: "https://twelve.tools", label: "Featured on Twelve Tools" },
  {
    href: "https://fazier.com",
    label: "Fazier badge",
    img: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light",
    width: 120,
    height: 26,
  },
  {
    href: "https://launchaf.com/products/product-107",
    label: "Featured on LaunchAF",
    img: "https://launchaf.com/api/badge/light?v=launchaf-blue-2026-2",
    width: 200,
    height: 56,
  },
] as const;

/** Product names on their own footer row. B2B only; merch and deals live on Brooms.ai. */
export const PRODUCT_FOOTER_LINKS = [
  { href: "https://firstdeploy.ai", label: "First Deploy AI" },
  { href: HIVE_CONSULT_PATH, label: "Agent Audit & Stabilization Sprint" },
  { href: "/concierge", label: "Fractional AI Ops Retainer" },
  { href: FD_FREIGHT_URL, label: "Freight Ops AI Agent" },
  { href: "https://burnbook.firstdeploy.ai/", label: "Burn Book" },
  { href: "https://cardbutler.firstdeploy.ai/", label: "Card Butler" },
] as const;

/** The one allowed consumer link: merch and gear live on Brooms.ai, footer only. */
export const BROOMS_URL = "https://brooms.ai/";

export const LINKEDIN_URL = "https://www.linkedin.com/company/agenthiveinc";
/** Organization sameAs (AI visibility packet 2026-11-17). Company profiles only; Daniel's personal LinkedIn stays on the Person node. */
export const ORG_SAME_AS = [
  "https://x.com/AgentHiveAI",
  LINKEDIN_URL,
  "https://clutch.co/profile/agenthive",
  "https://www.goodfirms.co/company/agenthive-inc",
  "https://firstdeploy.ai/",
  "https://indexme.lol/",
] as const;
export const DANIEL_LINKEDIN_URL = "https://www.linkedin.com/in/daniel-graham-92057a15";
export const ADDRESS_LOCALITY = "Palm Coast";
export const ADDRESS_REGION = "FL";
export const ADDRESS_COUNTRY = "US";
export const ADDRESS_LINE = "Palm Coast, FL";

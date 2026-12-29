// First-party click tracker map for agenthiveinc.com/go/<name>.
// Same pattern as firstdeploy.ai/go/<name>: log the click, then 302 to the
// exact destination with tracking params appended at redirect time.
// Stripe Payment Links: every URL below was verified active at the advertised
// price in /workspace/buy-path-audit-2026-09-28/REPORT.md (2026-09-28),
// then rechecked with curl -sI (no browser, redirects not followed) on 2026-11-23.
// Flick builds its Checkout server-side, so /go sends the
// buyer to the product page that holds the working plan buttons.
export type GoLink = { url: string; kind: "stripe" | "page"; label: string };

export const GO_LINKS: Record<string, GoLink> = {
  // B2B reset 2026-11-24: new ladder. Rechecked with curl -sI only (no browser, redirects not followed).
  sprint: { url: "https://buy.stripe.com/6oU14n2Es6CTfTf7ea2ZO1V", kind: "stripe", label: "Agent Audit & Stabilization Sprint — $2,500" },
  retainer: { url: "https://buy.stripe.com/eVq5kD3Iw4uLePbfKG2ZO1W", kind: "stripe", label: "Fractional AI Ops Retainer — $3,500/mo" },
  // First Deploy pricing section.
  "first-deploy": { url: "https://firstdeploy.ai/#pay", kind: "page", label: "First Deploy — pricing" },
  // /go/concierge was the $2,000/mo AI Concierge. That offer is retired; old links land on the retainer page.
  concierge: { url: "https://agenthiveinc.com/concierge", kind: "page", label: "Fractional AI Ops Retainer page (old Concierge link)" },
  "indexme-pro": { url: "https://buy.stripe.com/4gMcN52Ese5ldL7cyu2ZO1a", kind: "stripe", label: "IndexMe Pro — $19.99 once" },
  "indexme-studio": { url: "https://buy.stripe.com/aFa00jfre2mD8qN5622ZO1b", kind: "stripe", label: "IndexMe Studio — $29.99 once" },
  flick: { url: "https://flick.firstdeploy.ai/", kind: "page", label: "Flick — Lights $19/mo · Marquee $99 once" },
  // /go/ads-sprint (retired $297 Ad Sprint, then the retired $150 audit) now lands on the sprint page.
  // Tests check the redirect target only; do not fetch these URLs.
  "ads-sprint": { url: "https://agenthiveinc.com/consult", kind: "page", label: "Sprint page (retired Ad Sprint / $150 audit traffic)" },
  // /go/ads-engine was the $997/mo AI Ad Engine (plink_1UX116...). Retired 2026-11-29; old links land on the sprint page.
  "ads-engine": { url: "https://agenthiveinc.com/consult", kind: "page", label: "Sprint page (retired $997/mo AI Ad Engine link)" },
  // Live on Palm Coast AI, 2026-11-10: price_1UaJ40FJWYd4pYuxxNJ078sT, unit_amount 75000.
  "burn-book": { url: "https://buy.stripe.com/7sYcN5a6Ud1hcH3eGC2ZO1O", kind: "stripe", label: "Burn Book board packet — $750 once" },
  // /go/consult-30 was the $75 30-minute consult; retired, lands on the sprint page.
  "consult-30": { url: "https://agenthiveinc.com/consult", kind: "page", label: "Sprint page (retired $75 consult link)" },
  // Deploy Agent keeps its $625 deposit on the $1,250 go-live sprint.
  deposit: { url: "https://buy.stripe.com/7sY9ATenabXd7mJ7ea2ZO1i", kind: "stripe", label: "Deploy Agent go-live sprint deposit — $625 ($1,250)" },
  pack: { url: "https://buy.stripe.com/7sY9ATenabXd7mJ7ea2ZO1i", kind: "stripe", label: "Deploy Agent go-live sprint deposit — $625 ($1,250)" },
  // ainexus360.com offers. Buttons on that site should point here once approved.
  "ainexus-tier1": { url: "https://buy.stripe.com/dRm8wPgvif9pfTfaqm2ZO0S", kind: "stripe", label: "AI Nexus 360 — AI Readiness & Waste Audit (Tier 1)" },
  "ainexus-tier2": { url: "https://buy.stripe.com/fZueVd2EsbXd22p2XU2ZO0T", kind: "stripe", label: "AI Nexus 360 — Audit + 90-Day Execution Review (Tier 2) $6,500" },
  // Post-Quantum Readiness (2026-12-03, Daniel approved). Live on Palm Coast AI (acct_1SqPSHFJWYd4pYux).
  // Each link collects the domain(s) to scan and an ownership attestation at checkout. Checked with curl -sI only (no browser).
  "pq-snapshot": { url: "https://buy.stripe.com/7sYcN54MAf9p7mJgOK2ZO1X", kind: "stripe", label: "Post-Quantum Readiness Snapshot — $149 once" },
  "pq-plan": { url: "https://buy.stripe.com/14AfZh6UI3qH6iFfKG2ZO1Y", kind: "stripe", label: "Post-Quantum Readiness Plan — $1,500 once" },
  "pq-monitor": { url: "https://buy.stripe.com/bJe9ATdj66CTfTf2XU2ZO21", kind: "stripe", label: "Post-Quantum Readiness Monitoring — $149/mo" },
  "security-review": { url: "https://buy.stripe.com/4gM14n1Ao7GX7mJcyu2ZO1Z", kind: "stripe", label: "Security Readiness Review (ransomware + post-quantum) — $2,500 once" },
  // Booking app + First Workflow (2026-12-07, exercise A). Links already live on Palm Coast AI (acct_1SqPSHFJWYd4pYux);
  // book.firstdeploy.ai and firstdeploy.ai/workflow point here so buy_click, UTMs and client_reference_id are first-party.
  // Checked with curl -sI only (no browser).
  "booking-setup": { url: "https://buy.stripe.com/cNidR9baY5yPfTf7ea2ZO1E", kind: "stripe", label: "Booking app setup — $100 once" },
  "booking-monthly": { url: "https://buy.stripe.com/6oUaEXcf2e5lePbfKG2ZO1F", kind: "stripe", label: "Booking app — $10/mo" },
  "first-workflow": { url: "https://buy.stripe.com/9B66oH2Es4uL6iF5622ZO1C", kind: "stripe", label: "First Workflow — $97 once" },
  "pq-addon": { url: "https://buy.stripe.com/cNiaEXdj65yPgXjeGC2ZO20", kind: "stripe", label: "Post-Quantum add-on for ransomware audit clients — $750 once" },
  // Breach & Outage Readiness Test (2026-12-11). The Authorized Test from $3,500 has no Stripe link; it goes to Calendly.
  // Checked with curl -sI only (no browser).
  "readiness-check": { url: "https://buy.stripe.com/8x24gz5QE3qH0Yl5622ZO23", kind: "stripe", label: "Breach & Outage Readiness Check — $249 once" },
  "readiness-tabletop": { url: "https://buy.stripe.com/00weVdenaaT936t0PM2ZO24", kind: "stripe", label: "Breach & Outage Tabletop Test — $1,500 once" },
  // Tailnet hardening intro pricing (2026-12-27, Daniel approved $99 / $399). Live on Palm Coast AI.
  "tailnet-review": { url: "https://buy.stripe.com/3cI9ATa6U5yPePb41Y2ZO2t", kind: "stripe", label: "Tailnet Access Review — $99 intro once" },
  "tailnet-lockdown": { url: "https://buy.stripe.com/cNieVdfreaT90Yl9mi2ZO2u", kind: "stripe", label: "Tailnet Lockdown — $399 intro once" },
  // Claude Desktop check and cleanup (2026-12-29, Daniel approved). Live Payment Link on Palm Coast AI.
  // Product prod_VtuAc7LeHA0cRd, $99 one-time. Do not open buy.stripe.com in a browser to verify.
  "claude-cleanup": { url: "https://buy.stripe.com/5kQ9ATbaY0ev4ax9mi2ZO2v", kind: "stripe", label: "Claude Desktop Check and Cleanup — $99 once" },
};

export const cleanToken = (s: unknown, max = 40): string =>
  String(s ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, max);

/** Build the redirect target for a /go click. `from` is already cleaned. */
export function goTarget(name: string, from: string, token?: string): string | null {
  const link = GO_LINKS[name];
  if (!link) return null;
  const dest = new URL(link.url);
  // book-* / fd-* come from our own sister sites (book.firstdeploy.ai, firstdeploy.ai) so the UTM source says where the click really started.
  const src = from.startsWith("x") ? "x" : from.startsWith("book-") ? "book.firstdeploy.ai" : from.startsWith("fd-") ? "firstdeploy.ai" : "agenthiveinc.com";
  if (link.kind === "stripe") {
    // 2026-12-05 paid-stitch: optional random click token suffix. The token is the only join key the
    // Stripe webhook needs; person/session ids stay in Netlify Blobs, never in this URL.
    const ref = token ? `ah_${from}_${name}_${token}` : `ah_${from}_${name}`;
    dest.searchParams.set("client_reference_id", ref.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 200));
  }
  dest.searchParams.set("utm_source", src);
  dest.searchParams.set("utm_medium", "hub");
  dest.searchParams.set("utm_campaign", name);
  dest.searchParams.set("utm_content", from);
  return dest.toString();
}

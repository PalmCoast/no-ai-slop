import { BRAND_URL } from "./brand.ts";

/**
 * Post-Quantum Readiness offer (Daniel approved all tiers on 2026-12-03, 6:26 PM ET).
 * Stripe: live account Palm Coast AI (acct_1SqPSHFJWYd4pYux). Payment Links collect the domain(s) to scan
 * and an ownership attestation (custom fields `domains` and `attestation`). Buy buttons use /go/<slug>
 * (server-side buy_click on confirm) and data-product (client-side buy_click via /assets/buy-link-helper.js).
 */
export const PQ_PATH = "/post-quantum";
export const PQ_URL = `${BRAND_URL}${PQ_PATH}`;
export const PQ_NAME = "Post-Quantum Readiness";
export const PQ_TITLE = "Post-Quantum Readiness for your domains, from $149 | AgentHive Inc";
export const PQ_DESCRIPTION =
  "A calm, outside-in look at the encryption on the domains you own, a plain-English report in 48 hours, and a written plan if you want one. From $149. AgentHive Inc, Palm Coast, FL.";
export const PQ_H1 = "Know where your encryption stands. Plan the move on your own schedule.";
export const PQ_OG_IMAGE = `${BRAND_URL}/og-post-quantum.png`;
export const PQ_OG_ALT = "Post-Quantum Readiness from AgentHive Inc: a call to plan, not a panic. Snapshot from $149.";
/** Daniel's 30-minute booking page. Used for the scoped remediation work, which needs a signed scope of work. */
export const PQ_SCOPE_URL = "https://calendly.com/coltsinsider/30min";
export const PQ_SCOPE_LABEL = "Book a call to scope it";
export const PQ_LASTMOD = "2026-12-03";

export type PqTier = {
  /** /go/<slug> key in go-links.ts. Absent for the scoped (book a call) tier. */
  slug?: string;
  /** buy-link-helper product key (lowercase so cleanUtm keeps it intact). */
  product?: string;
  id: string;
  name: string;
  price: string;
  priceNote: string;
  amount: string;
  recurring?: boolean;
  blurb: string;
  bullets: string[];
  cta: string;
};

export const PQ_TIERS: PqTier[] = [
  {
    id: "snapshot",
    slug: "pq-snapshot",
    product: "pqsnap149",
    name: "Readiness Snapshot",
    price: "$149",
    priceNote: "one time",
    amount: "149.00",
    blurb: "The fast, self-serve first look. You list your domains at checkout, we send a written report in 48 hours.",
    bullets: [
      "Encryption settings on each domain you list: protocol versions, ciphers, and whether a post-quantum key exchange is offered",
      "Certificate key type and length, plus every name found in public certificate logs",
      "Email authentication: DKIM key lengths, SPF, DMARC, MTA-STS",
      "DNS checks: DNSSEC and CAA, plus the vendor stack we can see from your records",
      "A plain-English report with green, yellow and red findings and a top-5 fix list",
    ],
    cta: "Get the Snapshot, $149",
  },
  {
    id: "plan",
    slug: "pq-plan",
    product: "pqplan1500",
    name: "Readiness Plan",
    price: "$1,500",
    priceNote: "one time",
    amount: "1500.00",
    blurb: "The Snapshot plus the parts that need a person: your vendors, your inventory, and a written plan with an owner.",
    bullets: [
      "Everything in the Snapshot",
      "A vendor and cloud questionnaire for up to 10 vendors, prefilled from what we detect, with answers collected in writing",
      "A crypto inventory template and a 60 to 90 minute working call",
      "A written transition plan: quick wins, long-lead items, owner, and a milestone map to 2031",
      "Delivered over about 2 to 3 weeks",
    ],
    cta: "Start the Readiness Plan, $1,500",
  },
  {
    id: "remediation",
    name: "Readiness + Remediation",
    price: "From $4,000",
    priceNote: "scoped to your systems",
    amount: "4000.00",
    blurb: "The Plan plus hands-on fixes. Because we touch your systems, it starts with a short call and a signed scope of work.",
    bullets: [
      "Everything in the Readiness Plan",
      "Hands-on fixes you authorize in writing: retiring deprecated TLS, upgrading certificates and keys, enabling hybrid post-quantum TLS where your host supports it",
      "A firmware and root-of-trust replacement list for the slow items",
      "Priced after a scoping call; nothing starts until the scope and authorization are signed",
    ],
    cta: PQ_SCOPE_LABEL,
  },
  {
    id: "monitoring",
    slug: "pq-monitor",
    product: "pqmonitor149",
    name: "Readiness Monitoring",
    price: "$149/mo",
    priceNote: "month to month",
    amount: "149.00",
    recurring: true,
    blurb: "So the plan does not go stale. Quarterly re-scans of the domains you own, with what changed.",
    bullets: [
      "A re-scan each quarter with a change report",
      "Alerts for weak keys and certificate or DKIM expiry",
      "Vendor roadmap tracking against your questionnaire answers",
      "Cancel any time",
    ],
    cta: "Start Monitoring, $149/mo",
  },
];

export const PQ_BUNDLES: PqTier[] = [
  {
    id: "review",
    slug: "security-review",
    product: "secreview2500",
    name: "Security Readiness Review",
    price: "$2,500",
    priceNote: "one time",
    amount: "2500.00",
    blurb: "Ransomware exposure and post-quantum readiness in one intake, one scan and one report with two sections. Ransomware is today’s fire; the post-quantum move is the scheduled one.",
    bullets: [
      "One intake and one outside-in scan for both sections",
      "Ransomware exposure review of what is publicly visible about your domains",
      "Post-quantum readiness section with the Snapshot findings",
      "Anything beyond public records starts only after you sign a written authorization",
    ],
    cta: "Book the Security Readiness Review, $2,500",
  },
  {
    id: "addon",
    slug: "pq-addon",
    product: "pqaddon750",
    name: "Post-Quantum add-on",
    price: "$750",
    priceNote: "for ransomware audit clients",
    amount: "750.00",
    blurb: "Already a ransomware audit client of ours? Add the post-quantum section to the same intake and the same scan.",
    bullets: ["Same intake and same scan as your audit", "Post-quantum readiness section added to your report", "Only for AgentHive ransomware audit clients"],
    cta: "Add post-quantum, $750",
  },
];

export const PQ_STEPS = [
  { title: "Pick and list your domains", body: "At checkout you enter the domains to review and confirm that you own them or are authorized to test them." },
  { title: "We look from the outside", body: "Ordinary connections, DNS records and public certificate logs. No port scanning, no login attempts, no vulnerability probing." },
  { title: "You get the report", body: "Plain English, in 48 hours after we confirm your domains. Green, yellow and red, with the top five fixes." },
  { title: "Decide what is next", body: "Stop there, add the Plan for your vendors and a written timeline, or keep a quarterly watch. Your call." },
];

export const PQ_LIMITS = [
  "We review only domains you own or are authorized to test, and we keep your confirmation on file.",
  "The outside-in review uses standard client connections, DNS and public certificate logs only. Anything inside your network, or any active testing, needs a signed scope of work first.",
  "This is advisory work. We describe findings as readiness and as aligned with published guidance. We do not promise outcomes or issue formal ratings, and our liability is limited to the fee you paid.",
  "Your inventory and vendor answers stay confidential, are stored per client, and are deleted on request. We never reuse them in marketing.",
];

export const PQ_FAQS = [
  {
    q: "Is something broken today?",
    a: "Nothing on this page says today’s encryption has failed. The public guidance is about planning: knowing what you use, asking vendors for their migration plans, and having a written transition plan on a timetable that still has room.",
  },
  {
    q: "Where does this come from?",
    a: "Public guidance from the NSA and the UK National Cyber Security Centre (NCSC). Both ask organizations to inventory the cryptography they rely on and plan the transition, and the NCSC’s highest-priority actions run to 2031. CNSA 2.0 is written for US national security systems, so we use it as a reference point, not a requirement for you.",
  },
  {
    q: "What do you actually scan?",
    a: "Only the domains you list and own. We make ordinary connections like any visitor’s browser would, read DNS records, and read public certificate logs. We do not port scan, test vulnerabilities, or log in to anything.",
  },
  {
    q: "What happens after I pay?",
    a: "Daniel Graham emails you within 1 business day to confirm the domains. The Snapshot report follows within 48 hours of that confirmation. For the Plan, he books the inventory call.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. The report is written for the person who owns the risk, with a short list of what to forward to whoever runs your email, hosting or IT.",
  },
  {
    q: "Why is the third option a call instead of a button?",
    a: "Hands-on fixes change your systems, so they need a signed scope of work and your written authorization first. A 30-minute call is the quickest way to get that priced.",
  },
] as const;

export const PQ_PRERENDER_HTML = `<main id="route-postquantum" class="section"><div class="container"><h1 class="display">${PQ_H1}</h1><p class="lede">A call to plan, not a panic. Public guidance from the NSA and the UK National Cyber Security Centre asks organizations to inventory their cryptography, ask vendors about migration plans, and write a transition plan. AgentHive Inc in Palm Coast, FL does the outside-in check on the domains you own, reports in plain English in 48 hours, and builds the written plan if you want one.</p><h2>Options</h2><ul>${[...PQ_TIERS, ...PQ_BUNDLES]
  .map((t) => `<li><strong>${t.name}</strong>, ${t.price} (${t.priceNote}). ${t.blurb}${t.slug ? ` <a href="/go/${t.slug}?from=pq-prerender" data-product="${t.product}" data-utm-source="dir" data-utm-medium="page" data-utm-content="pq-prerender-${t.id}">${t.cta}</a>` : ` <a href="${PQ_SCOPE_URL}" data-ph-cta="pq-scope" data-ph-from="pq-prerender">${t.cta}</a>`}</li>`)
  .join("")}</ul><p>Advisory work. Only domains you own or are authorized to test. Palm Coast, FL.</p></div></main>`;

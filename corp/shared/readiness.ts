import { BRAND_URL } from "./brand.ts";

/**
 * Breach & Outage Readiness Test offer.
 * Stripe Payment Links collect the domain(s) to check and an ownership attestation at checkout.
 * Buy buttons use /go/<slug> (server-side buy_click on confirm) and data-product
 * (client-side buy_click via /assets/buy-link-helper.js). The Authorized Test needs a
 * signed scope of work and written authorization, so it goes straight to Calendly.
 */
export const RD_PATH = "/readiness";
export const RD_URL = `${BRAND_URL}${RD_PATH}`;
export const RD_NAME = "Breach & Outage Readiness Test";
export const RD_TITLE = "Breach & Outage Readiness Test, from $249 | AgentHive Inc";
export const RD_DESCRIPTION =
  "Shows what would stop if a key service went down, what the workaround is, and who handles it. Readiness Check from $249, written report in 48 hours. AgentHive Inc, Palm Coast, FL.";
export const RD_H1 = "Know your plan works before you need it.";
export const RD_SUBHEAD =
  "The Breach & Outage Readiness Test shows what would stop if a key service went down, what the workaround is, and who handles it, so your team has a written plan before the day you need one.";
export const RD_OG_IMAGE = `${BRAND_URL}/og-readiness.png`;
export const RD_OG_ALT =
  "Breach & Outage Readiness Test from AgentHive Inc: know your plan works before you need it. Readiness Check from $249.";
/** Daniel's 30-minute booking page. Used for the free call and for scoping the Authorized Test. */
export const RD_SCOPE_URL = "https://calendly.com/coltsinsider/30min";
export const RD_SCOPE_LABEL = "Book a call to scope it";
export const RD_CALL_LABEL = "Book a free 30-minute call";
export const RD_LASTMOD = "2026-12-11";

export type RdTier = {
  /** /go/<slug> key in go-links.ts. Absent for the scoped (book a call) tier. */
  slug?: string;
  /** buy-link-helper product key (lowercase so cleanUtm keeps it intact). */
  product?: string;
  id: string;
  name: string;
  price: string;
  priceNote: string;
  amount: string;
  blurb: string;
  bullets: string[];
  cta: string;
};

export const RD_TIERS: RdTier[] = [
  {
    id: "check",
    slug: "readiness-check",
    product: "readinesscheck249",
    name: "Readiness Check",
    price: "$249",
    priceNote: "one time",
    amount: "249.00",
    blurb:
      "Our passive external scan of your own domains, plus your vendor-dependency map showing what breaks and the workaround if each service goes down. Written report in 48 hours.",
    bullets: [
      "A passive check of TLS, email authentication, DNS, certificates and post-quantum readiness",
      "A vendor-dependency map built from a short intake: cloud, Microsoft 365 or Google, payroll, payments/POS, bank, password manager and key SaaS",
      "For each service, what breaks if it goes down and what the workaround is",
    ],
    cta: "Start the Readiness Check, $249",
  },
  {
    id: "tabletop",
    slug: "readiness-tabletop",
    product: "readinesstabletop1500",
    name: "Tabletop Test",
    price: "$1,500",
    priceNote: "one time",
    amount: "1500.00",
    blurb:
      "A 90-minute guided video drill with your team on realistic scenarios: a Microsoft/AWS outage, payroll down on payday, a payment processor down, a password manager breach, and a ransomware hit. Then a written fix list and a one-page incident playbook.",
    bullets: [
      "A 90-minute guided video drill with your team",
      "Realistic scenarios: a Microsoft/AWS outage, payroll down on payday, a payment processor down, a password manager breach, and a ransomware hit",
      "A written fix list and a one-page incident playbook",
    ],
    cta: "Start the Tabletop Test, $1,500",
  },
  {
    id: "authorized",
    name: "Authorized Test",
    price: "from $3,500",
    priceNote: "scoped, priced on a call",
    amount: "3500.00",
    blurb:
      "Hands-on checks: a backup restore test, an MFA and password manager review, and a phishing simulation. We agree scope and price on a call, and nothing hands-on starts until there is a signed scope of work and written authorization.",
    bullets: [
      "A backup restore test",
      "An MFA and password manager review",
      "A phishing simulation",
      "Nothing hands-on starts until there is a signed scope of work and written authorization",
    ],
    cta: RD_SCOPE_LABEL,
  },
];

export const RD_WHY_INTRO =
  "Most businesses run on a handful of outside services: email, cloud, payroll, payments, the bank, a password manager. If one has a bad day, do you know what to do, and who does it?";

/** The three confirmed incidents cited on the page, in copy order. Source name is the link text. */
export const RD_INCIDENTS = [
  {
    date: "July 19, 2024",
    text: "a CrowdStrike content update caused Windows systems to crash.",
    source: "CrowdStrike post-incident report",
    url: "https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/",
  },
  {
    date: "October 19–20, 2025",
    text: "AWS reported a service disruption in its Northern Virginia (US-EAST-1) region.",
    source: "AWS post-event summary",
    url: "https://aws.amazon.com/message/101925/",
  },
  {
    date: "February–March 2024",
    text: "a cyberattack on Change Healthcare disrupted pharmacy, medical claims and payment systems across the U.S. health system.",
    source: "UnitedHealth Group update",
    url: "https://www.unitedhealthgroup.com/newsroom/2024/2024-03-07-uhg-update-change-healthcare-cyberattack.html",
  },
] as const;

export const RD_WHY_CLOSE =
  "Outages and breaches happen to big providers too. A written, tested plan helps any business keep working through one.";

export const RD_COVERS = [
  {
    title: "Your domains, from the outside.",
    body: "A passive check of TLS, email authentication, DNS, certificates and post-quantum readiness.",
  },
  {
    title: "The services you depend on.",
    body: "A vendor-dependency map built from a short intake: cloud, Microsoft 365 or Google, payroll, payments/POS, bank, password manager and key SaaS. For each one, it shows what breaks if it goes down and what the workaround is.",
  },
];

export const RD_STEPS = [
  {
    title: "Choose a tier",
    body: "At checkout, list the domains you want checked and confirm you own them or are authorized to have them assessed.",
  },
  {
    title: "Tell us what you rely on",
    body: "Fill in a short intake about your providers, backups, sign-in security and who is on call.",
  },
  {
    title: "We check and map",
    body: "We scan only the domains you listed and build your dependency map.",
  },
  {
    title: "You get a plan",
    body: "A written report, or for the Tabletop Test, a drill with your team followed by a fix list and a one-page playbook.",
  },
];

export const RD_FAQS = [
  {
    q: "Is the scan safe for our systems?",
    a: "It's passive and external: public DNS, public certificate records and ordinary website connections, on domains you confirm you own or are authorized to have assessed.",
  },
  {
    q: "Do you need our passwords?",
    a: "No. Vendor names and settings are enough.",
  },
  {
    q: "Is this a certification or an audit?",
    a: "No. This is a practical readiness review and a written plan. It isn't a certification, an audit or legal advice.",
  },
  {
    q: "Which tier should we start with?",
    a: "The $249 Readiness Check gives you the picture. Pick the Tabletop Test to practice with your team, or the Authorized Test for hands-on checks.",
  },
] as const;

/** Proof strip under the hero (Design layout, Marketing facts). */
export const RD_PROOF = [
  "Passive external scan of your own domains",
  "Written report in 48 hours",
  "Guided drill, fix list and playbook",
  "Active testing only after a signed scope",
] as const;

/** What-you-get deliverable cards (Design layout). */
export const RD_GET = [
  {
    tag: "Readiness Check",
    title: "A written report",
    body: "Findings from the passive scan of your domains, delivered in 48 hours.",
  },
  {
    tag: "Readiness Check",
    title: "Your vendor-dependency map",
    body: "Cloud, Microsoft 365 or Google, payroll, payments and POS, bank, password manager and key SaaS: what breaks and the workaround for each.",
  },
  {
    tag: "Tabletop Test",
    title: "A written fix list",
    body: "What to change after the drill, written down.",
  },
  {
    tag: "Tabletop Test",
    title: "A one-page incident playbook",
    body: "One page you can find fast when it counts.",
  },
];

/** The five Tabletop scenarios, in the Tabletop Test copy order. */
export const RD_SCENARIOS = [
  "A Microsoft/AWS outage",
  "Payroll down on payday",
  "A payment processor down",
  "A password manager breach",
  "A ransomware hit",
] as const;

export const RD_FOR = [
  {
    title: "You run on cloud and SaaS",
    body: "Microsoft 365 or Google, AWS or another cloud, and a few apps the team can't work without.",
  },
  {
    title: "Money moves through a few vendors",
    body: "Payroll, a payment processor or POS, and your bank. If one pauses, you want the workaround ready.",
  },
  {
    title: "You want a plan on paper",
    body: "A fix list and a one-page playbook, written before the stressful day, not during it.",
  },
];

export const RD_LIMITS = [
  "We scan only domains you own or are authorized to test, and the checkout asks you to confirm that for each one.",
  "The Readiness Check is a passive external scan plus a vendor map from your intake form. It does not log in to anything.",
  "The Authorized Test requires a signed scope of work and written authorization before any active testing.",
  "This is a practical readiness review and a written plan. It isn't a certification, an audit or legal advice.",
];

export const RD_CLOSE_HEADLINE = "Put your plan on paper before you need it.";
export const RD_CLOSE_BODY =
  "Start with the $249 Readiness Check, or book a free 30-minute call and we'll help you pick the right tier.";


export const RD_TAILNET_REVIEW_URL = "https://buy.stripe.com/3cI9ATa6U5yPePb41Y2ZO2t";
export const RD_TAILNET_LOCKDOWN_URL = "https://buy.stripe.com/cNieVdfreaT90Yl9mi2ZO2u";
export const RD_TAILNET_HEADLINE = "Know what your servers can reach, not just how you reach them.";
export const RD_TAILNET_INTRO =
  "Tailscale's default policy lets every device on a new tailnet connect to every other device on every port (Tailscale docs). If you never changed it, a cloud server or AI agent box can start connections to your laptop, NAS or office PC.";
export const RD_TAILNET_LIMIT =
  "An outside scan cannot see a tailnet policy. For the review, you share your exported policy file and device list, and we change nothing.";
export const RD_TAILNET_DOCS = "https://tailscale.com/docs/features/access-control/acls";

export type RdTailnetOffer = {
  id: string;
  slug: string;
  product: string;
  name: string;
  price: string;
  priceNote: string;
  checkout: string;
  blurb: string;
  bullets: string[];
  cta: string;
};

export const RD_TAILNET: RdTailnetOffer[] = [
  {
    id: "review",
    slug: "tailnet-review",
    product: "tailnetreview99",
    name: "Tailnet Access Review",
    price: "$99",
    priceNote: "intro, one time",
    checkout: RD_TAILNET_REVIEW_URL,
    blurb:
      "Read-only review of your exported Tailscale policy file and device list. Delivered within 48 hours: device-to-device reachability map, severity-ranked findings, and a drafted least-privilege policy.",
    bullets: [
      "We review your tailnet policy, tags, subnet routes, Tailscale SSH rules and device list",
      "You get a device-to-device access map and findings ranked by severity",
      "You get a proposed least-privilege policy with tests, ready to apply",
      "Read-only: you share your policy file and device list, and we change nothing",
      "Written report within 48 hours",
    ],
    cta: "Start the Tailnet Access Review, $99 intro",
  },
  {
    id: "lockdown",
    slug: "tailnet-lockdown",
    product: "tailnetlockdown399",
    name: "Tailnet Lockdown",
    price: "$399",
    priceNote: "intro, one time",
    checkout: RD_TAILNET_LOCKDOWN_URL,
    blurb:
      "Hands-on least-privilege Tailscale policy cutover with you after signed authorization. Scheduled within 3 business days; you keep full admin control.",
    bullets: [
      "We back up the policy and confirm rollback before any change",
      "One-way, least-privilege access, with tests and Preview rules checked first",
      "Applied in stages with you, then we confirm your own access still works",
      "Changes happen only with your signed authorization, and you keep admin control",
    ],
    cta: "Start the Tailnet Lockdown, $399 intro",
  },
];

export const RD_PRERENDER_HTML = `<main id="route-readiness" class="section"><div class="container"><h1 class="display">${RD_H1}</h1><p class="lede">${RD_SUBHEAD}</p><p><a href="/go/readiness-check?from=readiness-prerender" data-product="readinesscheck249" data-utm-source="dir" data-utm-medium="page" data-utm-content="readiness-prerender-check">${RD_TIERS[0].cta}</a> · <a href="${RD_SCOPE_URL}" data-ph-cta="readiness-scope" data-ph-from="readiness-prerender">${RD_CALL_LABEL}</a></p><h2>Why this matters</h2><p>${RD_WHY_INTRO}</p><ul>${RD_INCIDENTS.map((i) => `<li>${i.date}: ${i.text} <a href="${i.url}">${i.source}</a></li>`).join("")}</ul><p>${RD_WHY_CLOSE}</p><ul>${RD_PROOF.map((p) => `<li>${p}</li>`).join("")}</ul><h2>Three ways to test your plan</h2><ul>${RD_TIERS.map((t) => `<li><strong>${t.name}</strong>, ${t.price} (${t.priceNote}). ${t.blurb}${t.slug ? ` <a href="/go/${t.slug}?from=readiness-prerender" data-product="${t.product}" data-utm-source="dir" data-utm-medium="page" data-utm-content="readiness-prerender-${t.id}">${t.cta}</a>` : ` <a href="${RD_SCOPE_URL}" data-ph-cta="readiness-scope" data-ph-from="readiness-prerender">${t.cta}</a>`}</li>`).join("")}</ul><h2>What the test covers</h2><ul>${RD_COVERS.map((c) => `<li>${c.title} ${c.body}</li>`).join("")}</ul><ul>${RD_GET.map((g) => `<li><strong>${g.title}</strong> ${g.body}</li>`).join("")}</ul><h3>The five scenarios in the Tabletop Test</h3><ol>${RD_SCENARIOS.map((s) => `<li>${s}</li>`).join("")}</ol><h2>How it works</h2><ol>${RD_STEPS.map((s, i) => `<li>${i + 1}. ${s.title}. ${s.body}</li>`).join("")}</ol><h2>Who it's for</h2><ul>${RD_FOR.map((f) => `<li><strong>${f.title}</strong> ${f.body}</li>`).join("")}</ul><h2>What this is, and what it is not</h2><ul>${RD_LIMITS.map((l) => `<li>${l}</li>`).join("")}</ul><h2>FAQ</h2>${RD_FAQS.map((f) => `<p><strong>${f.q}</strong> ${f.a}</p>`).join("")}<h2>${RD_CLOSE_HEADLINE}</h2><p>${RD_CLOSE_BODY}</p><p>Questions? Call (320) 335-6186.</p><h2>${RD_TAILNET_HEADLINE}</h2><p>${RD_TAILNET_INTRO}</p><ul>${RD_TAILNET.map((t) => `<li><strong>${t.name}, ${t.price} intro</strong>. ${t.blurb} <a href="/go/${t.slug}?from=readiness-prerender-${t.id}" data-product="${t.product}" data-utm-source="dir" data-utm-medium="page" data-utm-content="readiness-prerender-${t.id}" data-checkout="${t.checkout}">${t.cta}</a></li>`).join("")}</ul><p>${RD_TAILNET_LIMIT} <a href="${RD_TAILNET_DOCS}">Tailscale docs</a></p></div></main>`;

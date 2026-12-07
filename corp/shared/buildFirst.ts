import { BRAND_NAME, BRAND_URL, HERO_H1 } from "./brand.ts";
import { B2B_TRUST_LINE } from "./b2bCopy.ts";
import type { Faq } from "./faqs.ts";

/**
 * Build-first search pages (MAR-9, 2026-12-07). One external channel: high-intent searches for the
 * "We build it first. You see it working before you pay." offer, aimed at owner-run local businesses.
 *
 * Copy rules: no price figures (none are approved for public use), no client names, no testimonials or
 * metrics, no promise-of-outcome or repayment language, no competitor names. Payment terms repeat the live homepage
 * copy only: preview first, fixed price agreed in writing before launch work starts, 50% to begin, the
 * rest as the site goes live.
 */
export const BUILD_FIRST_LASTMOD = "2026-12-07";
export const BUILD_FIRST_UPDATED = "December 7, 2026";
export const BUILD_FIRST_PHONE_DISPLAY = "(320) 335-6186";
export const BUILD_FIRST_PHONE_TEL = "+13203356186";
export const BUILD_FIRST_CTA_LABEL = "Get My Free Prototype";
/**
 * CEO change 2026-12-07: primary CTA feeds the two-step funnel Atlas is building (inline email form
 * "Get My Free Prototype", then /triage scope form, then the calendar). No homepage anchor exists yet,
 * so every CTA links to /triage?from=<page-slug>. Never /go/triage. When the homepage form anchor ships,
 * swap this one constant (for example "/#get-prototype") and keep the from= tag.
 */
export const BUILD_FIRST_CTA_PATH = "/triage";

export type BuildFirstSection = {
  h2: string;
  paras?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][]; note?: string };
};

export type BuildFirstPage = {
  /** Short key used in the per-page /triage from= tag. */
  key: string;
  path: string;
  crumb: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  sections: BuildFirstSection[];
  fits: { h2: string; bullets: string[] };
  notFits: { h2: string; bullets: string[] };
  faqs: Faq[];
  /** Comparison pages also publish an Article node. */
  article?: boolean;
};

const PAYMENT_LINE =
  "The price is fixed and agreed in writing before launch work starts. 50% to begin, the rest as you see the site go live.";

const FAIR_LIMITS: { h2: string; bullets: string[] } = {
  h2: "Where build-first is not the right call",
  bullets: [
    "You want to build it yourself and enjoy it. A do-it-yourself builder is a fair choice if you have the time.",
    "You run a large multi-location company or need a custom store or app. That is a bigger project and gets scoped on its own.",
    "Nobody on your side can decide what the site should say. A preview needs real answers about your services and prices.",
  ],
};

export const BUILD_FIRST_PAGES: BuildFirstPage[] = [
  {
    key: "preview",
    path: "/website-redesign-see-it-before-you-pay",
    crumb: "Website redesign: see it before you pay",
    title: "Website redesign: see it working before you pay | AgentHive Inc",
    description:
      "AgentHive Inc builds a working preview of your new website first, on your real services and prices. Click through it on your phone, then decide. Palm Coast, FL.",
    h1: "A website redesign where you see it working before you pay.",
    lede:
      "Most redesigns ask you to pay for a promise: a deposit, a mockup, a launch date. We build a working preview of your new site first, on your real services and prices, so you decide on something you can click.",
    sections: [
      {
        h2: "What you see before any money moves",
        paras: [
          "The first step is your free prototype request, then a free 30-minute walkthrough. You tell us what is leaking: a site that does not bring in calls, missed after-hours calls, scheduling kept on a whiteboard.",
          "Then we build. The preview is a working version of your new site, not a flat picture of one.",
        ],
        bullets: [
          "It runs on your real services, products and prices.",
          "You can click through it on your phone, the way your customers will.",
          "No payment is asked for before you have seen it.",
        ],
      },
      {
        h2: "What happens after you say yes",
        paras: [PAYMENT_LINE],
        bullets: [
          "Search basics go on every key page, so people looking for what you do can find you.",
          "A clear way to reach you on every page: your phone number, a form, and follow-up on the people who get in touch.",
          "Where it fits, an AI front desk that answers calls after hours.",
        ],
      },
      {
        h2: "Why we build first",
        paras: [
          "An owner should not have to judge a designer by other people's portfolios. Showing your site, on your numbers, answers most of the questions a proposal tries to answer.",
          "It also keeps the conversation honest. If the preview is wrong, you can say exactly what is wrong before any price is agreed.",
        ],
      },
      {
        h2: "One real example",
        paras: [
          "A local owner-run business saw a working preview of its new site before any money changed hands. We agreed the price in person afterwards. That is the pattern we repeat.",
        ],
      },
    ],
    fits: {
      h2: "Who this fits",
      bullets: [
        "Owner-run local businesses whose site looks dated or is hard to use on a phone.",
        "Owners who are tired of paying first and hoping.",
        "Businesses that lose calls and leads after hours and want a fix built into the rebuild.",
      ],
    },
    notFits: FAIR_LIMITS,
    faqs: [
      {
        q: "Do I pay anything to see the preview?",
        a: "No payment is asked for before you have seen the preview. The first step is your free prototype request, then a free 30-minute walkthrough.",
      },
      {
        q: "What if the preview is not right?",
        a: "Nothing has been charged at that point. Tell us what is off and we talk it through before any price is agreed.",
      },
      {
        q: "How much does the rebuild cost?",
        a: "It depends on the pages, the setup and the follow-up you need. The price is fixed and written down before launch work starts. Ask about it on the free walkthrough.",
      },
      {
        q: "Is this only a new look?",
        a: "No. The rebuild comes with growth setup: search basics on every key page and a way to follow up with the people who find you.",
      },
      {
        q: "Who does the work and where are you?",
        a: "Daniel Graham, a U.S. Army veteran, builds it. AgentHive Inc is based in Palm Coast, FL.",
      },
    ],
  },
  {
    key: "fixed",
    path: "/small-business-website-rebuild-fixed-price",
    crumb: "Small business website rebuild, fixed price",
    title: "Small business website rebuild at a fixed price | AgentHive Inc",
    description:
      "How a fixed-price website rebuild works for an owner-run business: what the price covers, what changes it, and when payments are due. Preview built first. Palm Coast, FL.",
    h1: "A small business website rebuild at a fixed price.",
    lede:
      "A fixed price should mean the number does not move once you agree to it. Here is how that works with us, what the price covers, and the questions to ask any web designer before you sign.",
    sections: [
      {
        h2: "What fixed price means here",
        paras: [
          "You see a working preview first. Once you approve it, the price is fixed and agreed in writing before launch work starts.",
          PAYMENT_LINE,
        ],
      },
      {
        h2: "What the price covers",
        bullets: [
          "The rebuild of your site on your real services, products and prices.",
          "Search basics on every key page.",
          "A clear way to reach you: phone number, form, and follow-up on the people who get in touch.",
          "Where it fits, an AI front desk that answers calls after hours.",
        ],
      },
      {
        h2: "What changes the price",
        paras: ["We say this up front so the number stays put afterwards."],
        bullets: [
          "How many pages the site needs.",
          "Whether you sell online or only take calls and quote requests.",
          "How much follow-up and call handling you want set up.",
          "Anything custom, such as a booking tool or a connection to the software you already use.",
        ],
      },
      {
        h2: "Questions to ask any web designer about a fixed price",
        bullets: [
          "What exactly is included, page by page?",
          "What happens if I want a change after the price is agreed?",
          "When is each payment due, and what do I have in hand at that point?",
          "Who owns the domain and the site files when it is done?",
          "Can I see a working version before I pay anything?",
        ],
        paras: ["We answer all five on the free walkthrough. Ask any other designer the same five."],
      },
    ],
    fits: {
      h2: "Who this fits",
      bullets: [
        "Owner-run local businesses that want one number, not an hourly meter.",
        "Owners who want to see the work before they commit to the price.",
      ],
    },
    notFits: FAIR_LIMITS,
    faqs: [
      {
        q: "Is the price quoted before I see the preview?",
        a: "You see the preview first. The price is fixed and agreed in writing after you approve it and before launch work starts.",
      },
      {
        q: "When do I pay?",
        a: "50% to begin, the rest as you see the site go live. Nothing is asked before you have seen the preview.",
      },
      {
        q: "Does the price include search setup?",
        a: "Yes. Search basics go on every key page as part of the rebuild.",
      },
      {
        q: "What if I add pages later?",
        a: "Extra pages or custom features change the scope, so we agree the new number in writing before we build them.",
      },
      {
        q: "How do I start?",
        a: "Click Get My Free Prototype, share your email and answer a few questions about the business. Bring your current site address and a list of what is not working.",
      },
    ],
  },
  {
    key: "builder",
    path: "/web-designer-who-builds-a-preview-first",
    crumb: "A web designer who builds a preview first",
    title: "A web designer who builds a preview first | AgentHive Inc",
    description:
      "Daniel Graham, a U.S. Army veteran with 20+ years in IT and telecom, builds a working preview of your website before you pay. What to look for and how it runs. Palm Coast, FL.",
    h1: "Looking for a web designer who builds a preview first?",
    lede:
      "Plenty of designers say \"see it first\". What matters is what you actually get to see. Here is what a real preview looks like, how we run it, and who builds it.",
    sections: [
      {
        h2: "What a real preview looks like",
        bullets: [
          "A working link you can open on your phone, not a flat mockup.",
          "Your real services, products, prices and contact details on it.",
          "Built before you are asked for money.",
          "Clear about what comes next: the price, the schedule, and what you get.",
        ],
      },
      {
        h2: "How we run it",
        bullets: [
          "Free 30-minute walkthrough. Tell us what is leaking: missed after-hours calls, a site that does not sell, whiteboard scheduling.",
          "We build a working preview of your new setup. It runs on your products and your prices, and you can click through it on your phone.",
          "You approve it, we launch it. Fixed price agreed before we start: 50% to begin, the rest as you see it go live.",
        ],
      },
      {
        h2: "Who builds it",
        paras: [
          B2B_TRUST_LINE,
          "You talk to the person doing the work. Daniel Graham builds the preview and runs the launch.",
        ],
      },
    ],
    fits: {
      h2: "Who this fits",
      bullets: [
        "Owners who want to talk to the builder, not an account manager.",
        "Owner-run local businesses that need the site and the follow-up fixed together.",
      ],
    },
    notFits: FAIR_LIMITS,
    faqs: [
      {
        q: "Is the preview a mockup or a working site?",
        a: "A working site you can click through on your phone, built on your real services and prices.",
      },
      {
        q: "Do I talk to the person who builds it?",
        a: "Yes. Daniel Graham builds the preview and runs the launch.",
      },
      {
        q: "What do you build besides the site?",
        a: "Growth setup that comes with the rebuild: search basics on every key page and follow-up on the people who find you. Where it fits, an AI front desk that answers after-hours calls.",
      },
      {
        q: "Do you work in person?",
        a: "AgentHive Inc is in Palm Coast, FL. Start with the free walkthrough and we decide the best way to work together.",
      },
      {
        q: "How do I get a preview built?",
        a: "Click Get My Free Prototype, answer a few questions about your business, then pick a time for the free 30-minute walkthrough.",
      },
    ],
  },
  {
    key: "payafter",
    path: "/pay-after-you-see-the-website",
    crumb: "Pay after you see the website",
    title: "Pay after you see the website: what it means | AgentHive Inc",
    description:
      "What \"pay after you see it\" means for a website rebuild: when money moves, what you have in hand at each step, and the red flags to check. AgentHive Inc, Palm Coast, FL.",
    h1: "Pay after you see the website. Here is what that means.",
    lede:
      "\"Pay after you see it\" is easy to say and easy to blur. This page spells out exactly when money moves with us, so you can compare it with any other offer.",
    sections: [
      {
        h2: "The order of events",
        bullets: [
          "Get My Free Prototype: your email and a few questions about the business. No payment.",
          "Free 30-minute walkthrough. No payment.",
          "We build a working preview of your new site. No payment.",
          "You click through it and tell us what you think. No payment yet.",
          "You approve it. The price is fixed and agreed in writing before launch work starts.",
          "50% to begin. The rest as you see the site go live.",
        ],
      },
      {
        h2: "What it does not mean",
        paras: [
          "It does not mean you pay at the very end of the project. Once you have approved the preview and the written price, 50% starts the launch work and the rest is due as the site goes live.",
          "What it does mean is that no money changes hands until you have seen your own site working.",
        ],
      },
      {
        h2: "Red flags in any pay-later offer",
        bullets: [
          "The \"preview\" is a flat picture, so you are still judging a promise.",
          "The scope is vague, so the price can move after you say yes.",
          "Nobody will say when each payment is due.",
          "You cannot reach the person doing the work.",
        ],
      },
    ],
    fits: {
      h2: "Who this fits",
      bullets: [
        "Owners who have been burned by paying a deposit and waiting.",
        "Owner-run local businesses that want to judge the work, not the pitch.",
      ],
    },
    notFits: FAIR_LIMITS,
    faqs: [
      {
        q: "Do I pay before the preview exists?",
        a: "No. No payment is asked for before you have seen the preview.",
      },
      {
        q: "When is the first payment?",
        a: "After you approve the preview and the written price: 50% to begin launch work.",
      },
      {
        q: "When is the rest due?",
        a: "As you see the site go live.",
      },
      {
        q: "Can the price change after I approve?",
        a: "The price is fixed and agreed in writing before launch work starts. Added scope is agreed in writing before it is built.",
      },
      {
        q: "How do I start?",
        a: `Click Get My Free Prototype, or call ${BUILD_FIRST_PHONE_DISPLAY}.`,
      },
    ],
  },
  {
    key: "compare",
    path: "/build-first-vs-pay-upfront-vs-diy-website",
    crumb: "Build-first vs pay-upfront vs DIY",
    title: "Build-first vs pay-upfront agency vs DIY builder | AgentHive Inc",
    description:
      "Three ways to get a new website: build-first, an agency that takes a deposit before design, or a do-it-yourself builder. When each fits an owner-run business. AgentHive Inc.",
    h1: "Build-first, pay-upfront agency, or DIY builder: which fits?",
    lede:
      "There are three common ways to get a new website. This is a plain comparison of the approaches, not of any company. We build first, so we are one of the three, and we say where the other two are the better call.",
    article: true,
    sections: [
      {
        h2: "The three approaches side by side",
        table: {
          head: ["", "Build-first (us)", "Pay-upfront agency", "DIY builder"],
          rows: [
            ["What you see before paying", "A working preview on your real services and prices", "Usually a proposal and design mockups", "A template you fill in yourself"],
            ["When money moves", "After you approve the preview: 50% to begin, the rest as the site goes live", "A deposit commonly comes first, before design starts", "A subscription from the day you start"],
            ["Who does the work", "Daniel Graham, the person you talk to", "A team, often through an account manager", "You"],
            ["Your time", "A 30-minute walkthrough, then your feedback on the preview", "Meetings, questionnaires and review rounds", "The most time of the three"],
            ["Main risk", "A preview that is not right, caught before you pay", "Paying before you see something that works", "A site that never gets finished or does not bring in calls"],
            ["Good fit", "Owner-run local business that wants it done and working", "Larger or more complex projects", "Owners with time who enjoy building"],
          ],
          note: "Comparisons describe common approaches in general terms. They do not describe any specific company. Our terms are the ones published on this site. Checked December 7, 2026.",
        },
      },
      {
        h2: "Where the other two win",
        bullets: [
          "An agency fits a large, multi-location or custom project that needs a full team and a long plan.",
          "A DIY builder fits an owner who has the time, enjoys it and has a simple brief.",
        ],
      },
      {
        h2: "Where build-first wins",
        bullets: [
          "You want to judge a working site, not a proposal.",
          "You want one person accountable for the site and the follow-up.",
          "You want growth setup, search basics and call follow-up, built into the rebuild.",
        ],
        paras: [PAYMENT_LINE],
      },
    ],
    fits: {
      h2: "Pick build-first if",
      bullets: [
        "You run an owner-run local business and want a working site you can approve before the work is paid for.",
        "You want search basics and follow-up built in, not bolted on later.",
      ],
    },
    notFits: FAIR_LIMITS,
    faqs: [
      {
        q: "Is build-first cheaper than an agency?",
        a: "This page does not compare prices. Ask for the written scope and payment dates from anyone you consider, then compare what you get and when you pay.",
      },
      {
        q: "Is a DIY builder a bad choice?",
        a: "No. It is a fair choice if you have the time and a simple brief. The cost is your time and a site that may not bring in calls on its own.",
      },
      {
        q: "Why would an agency take a deposit first?",
        a: "A team on payroll is paid while it designs, so a deposit is common. That is a reason to compare when money moves, not a reason to avoid agencies.",
      },
      {
        q: "What is the catch with build-first?",
        a: "It works best when you can say what the business does and what it charges. If nobody can decide, a preview has nothing real to show.",
      },
      {
        q: "How do I start?",
        a: "Click Get My Free Prototype, then pick a time for the free 30-minute walkthrough.",
      },
    ],
  },
];

export const BUILD_FIRST_PATHS = BUILD_FIRST_PAGES.map((page) => page.path);

export function buildFirstPageFor(path: string): BuildFirstPage | undefined {
  const clean = path === "/" ? path : path.replace(/\/$/, "");
  return BUILD_FIRST_PAGES.find((page) => page.path === clean);
}

export function buildFirstTriageHref(page: BuildFirstPage, slot: string): string {
  return `${BUILD_FIRST_CTA_PATH}?from=${encodeURIComponent(`bf-${page.key}-${slot}`)}`;
}

function esc(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Static prerender body (crawlers get the full copy without running the app). */
export function buildFirstBodyHtml(page: BuildFirstPage): string {
  const sections = page.sections
    .map((s) => {
      const paras = (s.paras ?? []).map((p) => `<p>${esc(p)}</p>`).join("");
      const bullets = s.bullets ? `<ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "";
      const table = s.table
        ? `<table><thead><tr>${s.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.table.rows
            .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
            .join("")}</tbody></table>${s.table.note ? `<p>${esc(s.table.note)}</p>` : ""}`
        : "";
      return `<h2>${esc(s.h2)}</h2>${paras}${bullets}${table}`;
    })
    .join("");
  const fit = (box: { h2: string; bullets: string[] }) => `<h2>${esc(box.h2)}</h2><ul>${box.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
  const faqs = `<h2>Questions</h2>${page.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`;
  const others = BUILD_FIRST_PAGES.filter((p) => p.path !== page.path)
    .map((p) => `<li><a href="${p.path}">${esc(p.crumb)}</a></li>`)
    .join("");
  const cta = `<p><a href="${buildFirstTriageHref(page, "prerender")}" data-ph-cta="prototype" data-ph-from="bf-${page.key}-prerender">${BUILD_FIRST_CTA_LABEL}</a> · Phone <a href="tel:${BUILD_FIRST_PHONE_TEL}">${BUILD_FIRST_PHONE_DISPLAY}</a> · ${esc(BRAND_NAME)}, Palm Coast, FL</p>`;
  return `<main id="route-bf${page.key}" class="section"><div class="container"><p><a href="/">${esc(BRAND_NAME)}</a> / ${esc(page.crumb)}</p><h1 class="display">${esc(page.h1)}</h1><p class="lede">${esc(page.lede)}</p><p>${esc(HERO_H1)} Updated ${BUILD_FIRST_UPDATED}.</p>${cta}${sections}${fit(page.fits)}${fit(page.notFits)}${faqs}<h2>More on rebuilding your website</h2><ul>${others}</ul>${cta}</div></main>`;
}

export const BUILD_FIRST_HOME_LINKS = BUILD_FIRST_PAGES.map((page) => ({ href: page.path, label: page.crumb }));

export function buildFirstUrl(page: BuildFirstPage): string {
  return `${BRAND_URL}${page.path}`;
}

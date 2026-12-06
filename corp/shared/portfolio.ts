import { FD_CONSULT_URL, FD_NAME, FD_PRICE, FD_URL, INDEXME_BLURB, INDEXME_NAME, INDEXME_URL } from "./brand.ts";

export type SiteHost = "netlify" | "custom" | "github" | "vercel";
export type SiteStatusHint = "live" | "lab";
export type SiteCategory =
  | "flagship"
  | "ops"
  | "saas"
  | "field"
  | "infra"
  | "studio"
  | "lab";

export type HiveSite = {
  slug: string;
  name: string;
  url: string;
  github?: string;
  description: string;
  price?: string;
  category: SiteCategory;
  host: SiteHost;
  statusHint: SiteStatusHint;
  featured?: boolean;
  /** On-site page on agenthiveinc.com, used for portfolio cards when there is no custom domain. */
  pagePath?: string;
};

/** Destination for homepage portfolio cards. Prefers an on-site page when one is set. */
export function cardHref(site: HiveSite): string {
  return site.pagePath ?? site.url;
}

export function cardIsExternal(site: HiveSite): boolean {
  const href = cardHref(site);
  return /^https?:\/\//i.test(href) && !href.startsWith("https://agenthiveinc.com");
}

export const HIVE_SITES: HiveSite[] = [
  {
    slug: "agenthive",
    name: "AgentHive Inc",
    url: "https://agenthiveinc.com/",
    description: `AI ops for funded teams of 30 to 200: a $2,500 sprint and a $3,500/mo retainer. ${FD_NAME}.`,
    category: "flagship",
    host: "custom",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "first-deploy",
    name: FD_NAME,
    url: FD_URL,
    github: "https://github.com/PalmCoast/FirstDeploy",
    description: "A $2,500 sprint that cuts your team’s AI agent spend and stops loops and drift in 5 business days.",
    price: FD_PRICE,
    category: "ops",
    host: "custom",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "consult",
    name: "Agent Audit & Stabilization Sprint",
    url: FD_CONSULT_URL,
    description: "Free 30-minute Architecture & Spend Triage, then a fixed-price sprint delivered in 5 business days.",
    price: "$2,500 fixed",
    category: "ops",
    host: "custom",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "flick",
    name: "Flick",
    url: "https://flick.firstdeploy.ai/",
    description: "Browser screen recorder. Send a link. No login wall.",
    category: "saas",
    host: "custom",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "burn-book",
    name: "Burn Book",
    url: "https://burnbook.firstdeploy.ai/",
    github: "https://github.com/PalmCoast/no-ai-slop/tree/main/burnbook",
    description:
      "Ledger for a team's AI bill. Idle seats, duplicate tools, and rework, priced from the numbers you type. Board packet paid in full.",
    price: "$750 once",
    category: "saas",
    host: "custom",
    statusHint: "lab",
    featured: true,
  },
  {
    slug: "latch",
    name: "Latch",
    url: "https://latch.agenthiveinc.com/",
    github: "https://github.com/PalmCoast/no-ai-slop/tree/main/latch",
    description: "One task, a timer you can see coming, and a stop when it is too much. For AuDHD and CPTSD. The timer is free. Not a treatment.",
    price: "Timer free · Record $29 once",
    category: "saas",
    host: "custom",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "indexme",
    name: INDEXME_NAME,
    url: INDEXME_URL,
    description: `The ${INDEXME_BLURB}. Get the page found before you spend more on ads.`,
    price: "Pro $19.99 · Studio $29.99 one-time",
    category: "saas",
    host: "custom",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "ratetrap",
    name: "RateTrap",
    url: "https://ratetrap.netlify.app/",
    description: "Catch the rate trap before you sign.",
    price: "$29.99 one-time",
    category: "field",
    host: "netlify",
    statusHint: "live",
  },
  {
    slug: "claimcash",
    name: "ClaimCash",
    url: "https://getclaimcash.netlify.app/",
    description: "Find unclaimed money.",
    price: "$5 finder",
    category: "saas",
    host: "netlify",
    statusHint: "live",
  },
  {
    slug: "stateside",
    name: "Stateside Jobs",
    url: "https://stateside-jobs.netlify.app/",
    github: "https://github.com/PalmCoast/no-ai-slop/tree/main/stateside",
    description: "US-authorized IT jobs board. Veterans get first look. $10 per posting.",
    price: "Free for seekers · $10/posting",
    category: "saas",
    host: "netlify",
    statusHint: "live",
  },
  {
    slug: "bot-lock",
    name: "Bot Lock",
    url: "https://bot-lock.netlify.app/",
    github: "https://github.com/PalmCoast/bot-lock",
    description: "Lock down agent and tool access. Policy, audit, least privilege.",
    category: "infra",
    host: "netlify",
    statusHint: "live",
    featured: true,
    pagePath: "/bot-lock",
  },
  {
    slug: "hire-daniel",
    name: "Hire Daniel Graham",
    url: "https://hire-daniel-graham.netlify.app/",
    description: "Forward-deployed engineer who still sits with the work.",
    category: "ops",
    host: "netlify",
    statusHint: "live",
  },
  {
    slug: "writehive",
    name: "WriteHive",
    url: "https://writehive.netlify.app/",
    description: "AI word processor with RAID-0 document pooling across laptops on your Wi-Fi.",
    price: "$44.99 one-time",
    category: "saas",
    host: "netlify",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "hivebriefcase",
    name: "HiveBriefcase",
    url: "https://hivebriefcase.netlify.app/",
    github: "https://github.com/PalmCoast/agenthiveinc-hivebriefcase",
    description: "Portable identity and micropayments for AI agents. W3C DIDs, verifiable credentials, Base L2.",
    category: "infra",
    host: "netlify",
    statusHint: "live",
    featured: true,
  },
  {
    slug: "reviewhive",
    name: "ReviewHive",
    url: "https://reviewhive.netlify.app/",
    description: "One inbox for Google, Facebook, Play, App Store, and Tripadvisor reviews. Scores and drafts replies.",
    category: "saas",
    host: "netlify",
    statusHint: "live",
  },
  {
    slug: "nfc-review",
    name: "ReviewHive NFC",
    url: "https://nfc-review.netlify.app/",
    description: "NFC tap-to-review cards that send happy customers straight to your review page.",
    category: "field",
    host: "netlify",
    statusHint: "live",
  },
  {
    slug: "sonaris",
    name: "Sonaris",
    url: "https://sonaris-voice.netlify.app/",
    github: "https://github.com/PalmCoast/no-ai-slop/tree/main/sonaris",
    description: "Real-time voice layer for an AI assistant. Captions, turn-taking, persona voices, memory file.",
    category: "studio",
    host: "netlify",
    statusHint: "live",
    pagePath: "/sonaris",
  },
  {
    slug: "catcher",
    name: "CATCHER",
    url: "https://github.com/PalmCoast/catcher",
    github: "https://github.com/PalmCoast/catcher",
    description: "Paste a missed call, get the text to send back. No account. Hackyard Yard #1.",
    category: "lab",
    host: "github",
    statusHint: "lab",
  },
  {
    slug: "sidequest",
    name: "SideQuest",
    url: "https://github.com/PalmCoast/SideQuest",
    github: "https://github.com/PalmCoast/SideQuest",
    description: "Dating for busy engineers who might be shy.",
    category: "lab",
    host: "github",
    statusHint: "lab",
  },
  {
    slug: "fold-companion",
    name: "Fold Companion",
    url: "https://github.com/PalmCoast/no-ai-slop/tree/main/FoldCompanion",
    github: "https://github.com/PalmCoast/no-ai-slop/tree/main/FoldCompanion",
    description: "Android companion for the Galaxy Z Fold. Queues work off the phone. Never records calls.",
    category: "lab",
    host: "github",
    statusHint: "lab",
  },
  {
    slug: "pilemeter",
    name: "Tideview Pilemeter",
    url: "https://github.com/PalmCoast/tideview-pilemeter",
    github: "https://github.com/PalmCoast/tideview-pilemeter",
    description: "Point it at a pile of dirt. Get a volume.",
    category: "lab",
    host: "github",
    statusHint: "lab",
  },
];

export const NETLIFY_SITES = HIVE_SITES.filter((s) => s.host === "netlify");

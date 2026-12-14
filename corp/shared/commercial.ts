export const POSITIONING = "AI FinOps, Agent Reliability & Fractional AI Operations";
export const ASSESSMENT_PATH = "/assessment";
export const ASSESSMENT_THANKS_PATH = `${ASSESSMENT_PATH}/thanks`;
export const ASSESSMENT_LABEL = "Get your free AI spend assessment";

export const SERVICES = {
  assessment: {
    name: "AI Spend Assessment",
    price: 0,
    priceLabel: "Free",
    path: ASSESSMENT_PATH,
    summary: "Share your spend range, providers and biggest operational concern. We’ll review where to look first and whether a sprint makes sense.",
  },
  sprint: {
    name: "Agent Audit & Stabilization Sprint",
    price: 2500,
    priceLabel: "$2,500",
    path: "/consult",
    duration: "Five business days from kickoff",
    summary: "Baseline expenditure, fix agreed problems in your accounts, add spend controls, and hand over a before-and-after report and runbook.",
  },
  retainer: {
    name: "Fractional AI Operations Retainer",
    price: 3500,
    priceLabel: "$3,500/mo",
    path: "/concierge",
    summary: "Monitor agent failures and spend, improve reliability, and get business-day technical support and monthly reporting.",
  },
} as const;

/** Do not infer a commitment or cancellation window from conflicting marketing pages. */
export const RETAINER_TERMS = "Billing, commitment and cancellation terms are confirmed in the written service agreement before you sign.";

export const SPRINT_DELIVERABLES = [
  "Inventory of agents and workflows in scope, who runs them, schedules, model usage and baseline expenditure.",
  "Analysis of redundant runs, retry loops, model routing, token and context overhead, and cache opportunities.",
  "Approved changes in your accounts, including budget controls and alerts where supported.",
  "Before-and-after report, operational runbook, and handoff documentation for your team.",
] as const;

export function assessmentLinkProps(from: string) {
  return {
    href: `${ASSESSMENT_PATH}?from=${encodeURIComponent(from)}`,
    "data-ph-cta": "assessment",
    "data-ph-from": from,
  };
}

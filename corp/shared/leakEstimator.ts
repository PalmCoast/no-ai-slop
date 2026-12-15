import { ASSESSMENT_PROVIDERS, ASSESSMENT_SPEND } from "./assessment.ts";
import { calculateFinOps } from "./finopsCalculator.ts";

/**
 * AI spend leak estimator logic (home page special sauce).
 *
 * Honesty rules baked in here:
 * - No savings rate defaults to anything but 0%. The three assumption sliders
 *   start at 0 and only move when the visitor drags them, so the panel shows
 *   $0 until the visitor supplies their own what-if numbers.
 * - Checklist items restate sprint deliverables already published on /consult
 *   (inventory, billing views, run logs, routing, cache/context, caps). They
 *   describe where a sprint looks, never how much a visitor "is wasting".
 * - The spend slider ($500–$100,000) spans the assessment spend bands; it is
 *   the visitor's own ballpark input, used only for their what-if arithmetic.
 *   Assumption sliders cap at 30% to keep drag-modelling in a sane range.
 * - Dollar math reuses calculateFinOps (sequential application, no
 *   double-counting) with the "expected" scenario at the visitor's rates.
 */

export type LeakId = "retries" | "duplicates" | "model-fit" | "context" | "caps" | "unsure";

export const LEAK_TOGGLES: readonly { id: LeakId; label: string; check: string }[] = [
  {
    id: "retries",
    label: "Runaway retries or loops",
    check: "Retry counts per run in the run logs. A failing tool call retried all night is the first thing we stop.",
  },
  {
    id: "duplicates",
    label: "Duplicate scheduled jobs",
    check: "Scheduled jobs and routines that overlap, or kept running after the project they served ended.",
  },
  {
    id: "model-fit",
    label: "Big model on routine work",
    check: "Whether routine sorting or classification runs on a frontier model when a smaller one would pass your quality checks.",
  },
  {
    id: "context",
    label: "Long context resent every run",
    check: "Repeated history, whole documents and old tool output sent on every call — trimming and cache candidates.",
  },
  {
    id: "caps",
    label: "No caps or named owner",
    check: "Budget caps and alerts per key, seat and workflow, with one named owner for each.",
  },
  {
    id: "unsure",
    label: "Not sure yet",
    check: "Baseline first: inventory, billing views and run logs for the workflows in scope, before any change.",
  },
] as const;

/** First-look checks per provider family. Wording mirrors the /consult sprint scope. */
const PROVIDER_CHECKS: Record<string, string> = {
  openai: "OpenAI spend by model and key — which projects and keys drive the month, and where fallbacks add cost.",
  anthropic: "Anthropic spend by model and key — usage per workflow, including retries and fallback calls.",
  google: "Google / Vertex AI spend by model and project — which workloads drive the month.",
  aws: "AWS / Bedrock spend by model and account — usage tied back to the workflows that caused it.",
  azure: "Azure AI spend by model and subscription — usage tied back to the workflows that caused it.",
  cursor: "Cursor seats and usage per developer — plan assignment versus actual use across the team.",
  "github-copilot": "Copilot seats and usage per developer — who is licensed, and whether seats match use.",
  other: "Other tools in the stack: inventory each one with its owner, schedule and monthly cost.",
  "not-sure": "No provider pinned yet: the assessment starts by listing what runs and what each line costs.",
};

export type LeakChecklistItem = { title: string; detail: string };

export function buildLeakChecklist(providers: readonly string[], leaks: readonly LeakId[]): LeakChecklistItem[] {
  const items: LeakChecklistItem[] = [
    {
      title: "Baseline the month",
      detail: "Split the month by provider, model and workflow so the biggest line items are visible before changing anything.",
    },
  ];
  const seen = new Set<string>(["Baseline the month"]);
  for (const provider of providers) {
    const detail = PROVIDER_CHECKS[provider];
    if (!detail) continue;
    const label = ASSESSMENT_PROVIDERS.find(([value]) => value === provider)?.[1] ?? provider;
    const title = `Look at ${label} first`;
    if (seen.has(title)) continue;
    seen.add(title);
    items.push({ title, detail });
  }
  for (const leak of leaks) {
    const toggle = LEAK_TOGGLES.find((t) => t.id === leak);
    if (!toggle || seen.has(toggle.label)) continue;
    seen.add(toggle.label);
    items.push({ title: toggle.label, detail: toggle.check });
  }
  return items;
}

/** Map the visitor's ballpark spend onto an assessment spend band value. */
export function spendBandFor(monthlySpend: number): string {
  const spend = Math.max(0, monthlySpend);
  if (spend < 1000) return "under-1k";
  if (spend < 5000) return "1k-5k";
  if (spend < 25000) return "5k-25k";
  if (spend < 100000) return "25k-100k";
  return "100k-plus";
}

export const SPEND_BAND_LABELS: Record<string, string> = Object.fromEntries(ASSESSMENT_SPEND);

export type LeakAssumptions = { redundantPct: number; routingPct: number; cacheContextPct: number };

export const LEAK_DEFAULTS = {
  monthlySpend: 5000,
  redundantPct: 0,
  routingPct: 0,
  cacheContextPct: 0,
} as const;

/** What-if arithmetic at the visitor's own rates (expected scenario, sequential). */
export function estimateLeaks(monthlySpend: number, assumptions: LeakAssumptions) {
  return calculateFinOps(
    {
      monthlySpend,
      redundantPct: assumptions.redundantPct,
      routingPct: assumptions.routingPct,
      cacheContextPct: assumptions.cacheContextPct,
    },
    "expected",
  );
}

const money0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/**
 * Plain-text summary carried into the assessment billing-summary field.
 * Kept under the 600-character form limit and free of links/credentials
 * patterns so it passes the assessment summary safety checks unchanged.
 */
export function buildEstimatorSummary(input: {
  providers: readonly string[];
  leaks: readonly LeakId[];
  monthlySpend: number;
  assumptions: LeakAssumptions;
}): string {
  const providerLabels = input.providers
    .map((value) => ASSESSMENT_PROVIDERS.find(([v]) => v === value)?.[1] ?? value)
    .filter(Boolean);
  const leakLabels = input.leaks
    .map((id) => LEAK_TOGGLES.find((t) => t.id === id)?.label)
    .filter(Boolean) as string[];
  const estimate = estimateLeaks(input.monthlySpend, input.assumptions);
  const lines = [
    "Estimator summary (my selections):",
    `Providers: ${providerLabels.length ? providerLabels.join(", ") : "not picked yet"}.`,
    `Rough monthly AI spend: about ${money0.format(input.monthlySpend)} (${SPEND_BAND_LABELS[spendBandFor(input.monthlySpend)] ?? ""}).`,
    `Noticed so far: ${leakLabels.length ? leakLabels.join("; ") : "nothing picked yet"}.`,
    `My what-if assumptions: redundant ${input.assumptions.redundantPct}%, routing ${input.assumptions.routingPct}%, cache/context ${input.assumptions.cacheContextPct}%.`,
    `Illustrative only: about ${money0.format(estimate.monthlySavings)}/mo at those rates, not a measurement.`,
  ];
  return lines.join("\n").slice(0, 560);
}

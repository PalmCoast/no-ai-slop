import { SERVICES } from "./commercial.ts";

export const FINOPS_SPRINT_COST = SERVICES.sprint.price;
// Keep a full year of USD cents within JavaScript's safe integer range.
export const FINOPS_MAX_MONTHLY_SPEND = Math.floor(Number.MAX_SAFE_INTEGER / 1_200);

export const FINOPS_DEFAULTS = {
  monthlySpend: 10_000,
  redundantPct: 5,
  routingPct: 3,
  cacheContextPct: 2,
} as const;

export const FINOPS_SCENARIOS = {
  low: { id: "low", label: "Low", multiplier: 0.5 },
  expected: { id: "expected", label: "Expected", multiplier: 1 },
  high: { id: "high", label: "High", multiplier: 1.5 },
} as const;

export type FinOpsInputs = {
  monthlySpend: number;
  redundantPct: number;
  routingPct: number;
  cacheContextPct: number;
};

export type FinOpsScenario = keyof typeof FINOPS_SCENARIOS;

type FinOpsEstimate = {
  monthlySavings: number;
  annualSavings: number;
  optimizedSpend: number;
  paybackMonths: number | null;
  firstYearNet: number;
};

function clampFinite(value: number, max: number): number {
  return Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : 0;
}

export function calculateFinOps(
  inputs: FinOpsInputs,
  scenario: FinOpsScenario = "expected",
): FinOpsEstimate {
  const spend = clampFinite(inputs.monthlySpend, FINOPS_MAX_MONTHLY_SPEND);
  const { multiplier } = FINOPS_SCENARIOS[scenario];
  const rate = (pct: number) => Math.min(100, clampFinite(pct, 100) * multiplier) / 100;
  const redundant = rate(inputs.redundantPct);
  const routing = rate(inputs.routingPct);
  const cacheContext = rate(inputs.cacheContextPct);

  // Only charge each efficiency against the share that remains after the previous steps.
  const afterRedundant = 1 - redundant;
  const afterRouting = afterRedundant * (1 - routing);
  const savingsRate = Math.min(1, redundant + afterRedundant * routing + afterRouting * cacheContext);
  const monthlySavings = spend * savingsRate;
  const annualSavings = monthlySavings * 12;

  return {
    monthlySavings,
    annualSavings,
    optimizedSpend: spend - monthlySavings,
    paybackMonths: monthlySavings > 0 ? FINOPS_SPRINT_COST / monthlySavings : null,
    firstYearNet: annualSavings - FINOPS_SPRINT_COST,
  };
}

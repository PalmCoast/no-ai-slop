import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  calculateFinOps,
  FINOPS_DEFAULTS,
  FINOPS_MAX_MONTHLY_SPEND,
  FINOPS_SPRINT_COST,
} from "../shared/finopsCalculator";
import FinOpsCalculator from "../src/components/FinOpsCalculator";

const example = { monthlySpend: 10_000, redundantPct: 20, routingPct: 20, cacheContextPct: 20 };

describe("FinOps savings model", () => {
  it("applies each lever to residual spend and accounts for the one-time sprint fee once", () => {
    const result = calculateFinOps(example);

    // $10,000 → $8,000 → $6,400 → $5,120, not a 60% reduction.
    expect(result.optimizedSpend).toBeCloseTo(5_120);
    expect(result.monthlySavings).toBeCloseTo(4_880);
    expect(result.annualSavings).toBeCloseTo(58_560);
    expect(result.paybackMonths).toBeCloseTo(2_500 / 4_880);
    expect(result.firstYearNet).toBeCloseTo(56_060);
  });

  it("scales each lever for Low and High before applying it to residual spend", () => {
    const low = calculateFinOps(example, "low");
    const expected = calculateFinOps(example, "expected");
    const high = calculateFinOps(example, "high");

    expect(low.monthlySavings).toBeCloseTo(2_710);
    expect(expected.monthlySavings).toBeCloseTo(4_880);
    expect(high.monthlySavings).toBeCloseTo(6_570);
    expect(low.paybackMonths).toBeGreaterThan(expected.paybackMonths!);
    expect(high.paybackMonths).toBeLessThan(expected.paybackMonths!);
  });

  it("uses conservative nonzero rates for the editable example", () => {
    const result = calculateFinOps(FINOPS_DEFAULTS);

    expect(result.monthlySavings).toBeCloseTo(969.3);
    expect(result.monthlySavings / FINOPS_DEFAULTS.monthlySpend).toBeLessThan(0.1);
  });

  it("caps high-case rates at 100%, without overshooting baseline spend", () => {
    const result = calculateFinOps({ ...example, routingPct: 80, cacheContextPct: 100 }, "high");

    expect(result.monthlySavings).toBe(10_000);
    expect(result.optimizedSpend).toBe(0);
    expect(result.paybackMonths).toBe(0.25);
  });

  it("returns no payback when spend is zero or no savings levers are used", () => {
    const zeroSpend = calculateFinOps({ ...example, monthlySpend: 0 });
    const zeroRates = calculateFinOps({ ...example, redundantPct: 0, routingPct: 0, cacheContextPct: 0 });

    expect(zeroSpend).toEqual({
      monthlySavings: 0,
      annualSavings: 0,
      optimizedSpend: 0,
      paybackMonths: null,
      firstYearNet: -FINOPS_SPRINT_COST,
    });
    expect(zeroRates).toEqual({ ...zeroSpend, optimizedSpend: example.monthlySpend });
  });

  it("reports negative first-year net and a payback beyond year one for small savings", () => {
    const result = calculateFinOps({ monthlySpend: 100.25, redundantPct: 10, routingPct: 0, cacheContextPct: 0 });

    expect(result.monthlySavings).toBeCloseTo(10.025);
    expect(result.firstYearNet).toBeCloseTo(-2_379.7);
    expect(result.paybackMonths).toBeGreaterThan(12);
  });

  it("bounds malformed numeric inputs and keeps extreme annual spend finite", () => {
    expect(calculateFinOps({ ...example, monthlySpend: -500 }).monthlySavings).toBe(0);
    expect(calculateFinOps({ ...example, monthlySpend: Number.POSITIVE_INFINITY }).monthlySavings).toBe(0);
    expect(calculateFinOps({ ...example, redundantPct: Number.NaN, routingPct: -10, cacheContextPct: 125 }).monthlySavings)
      .toBe(example.monthlySpend);
    expect(calculateFinOps({ ...example, monthlySpend: Number.MAX_VALUE, redundantPct: 100 }).annualSavings)
      .toBe(FINOPS_MAX_MONTHLY_SPEND * 12);
  });

  it("does not multiply savings by workflow count or volume", () => {
    const withContext = { ...example, workflowCount: 14, monthlyVolume: 1_000_000 };

    expect(calculateFinOps(withContext)).toEqual(calculateFinOps(example));
  });
});

describe("FinOps calculator markup", () => {
  const html = renderToStaticMarkup(createElement(FinOpsCalculator));

  it("renders labeled numeric inputs, optional volume, and a native radio group", () => {
    const numericInputs = [...html.matchAll(/<input id="([^"]+)" type="number"[^>]*>/g)];
    expect(numericInputs).toHaveLength(6);
    for (const [markup, id] of numericInputs) {
      expect(html).toContain(`<label for="${id}">`);
      expect(html).toContain(`id="${id}-hint"`);
      expect(markup).toContain(`aria-describedby="${id}-hint"`);
      expect(markup.includes("required")).toBe(!id.endsWith("-monthlyVolume"));
    }

    expect(html.match(/type="radio"/g)).toHaveLength(3);
    expect(html.match(/checked=""/g)).toHaveLength(1);
    expect(html).toMatch(/checked=""[^>]*><span>Expected/);
    expect(html).toContain('role="status"');
    expect(html).toContain("Expected estimate: $969 monthly savings and $11,632 annual savings.");
  });

  it("exposes only the fixed assessment CTA, with no form submission", () => {
    expect(html).toContain('href="/assessment?from=calculator" data-ph-cta="assessment" data-ph-from="calculator"');
    expect(html.match(/href="/g)).toHaveLength(1);
    expect(html.match(/data-ph-cta="/g)).toHaveLength(1);
    expect(html).not.toContain("<form");
  });
});

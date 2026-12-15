import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { validateAssessment } from "../shared/assessment";
import {
  LEAK_TOGGLES,
  buildEstimatorSummary,
  buildLeakChecklist,
  estimateLeaks,
  spendBandFor,
} from "../shared/leakEstimator";
import { render } from "../src/entry-server";

describe("AI spend leak estimator logic", () => {
  it("starts every page with the baseline check and adds provider + leak items without duplicates", () => {
    const items = buildLeakChecklist(["openai", "cursor", "openai"], ["retries", "caps", "retries"]);
    expect(items[0].title).toBe("Baseline the month");
    const titles = items.map((item) => item.title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(titles).toContain("Look at OpenAI first");
    expect(titles).toContain("Look at Cursor first");
    expect(titles).toContain("Runaway retries or loops");
    expect(titles).toContain("No caps or named owner");
    expect(buildLeakChecklist([], [])).toHaveLength(1);
    expect(buildLeakChecklist(["bogus-provider"], ["retries" as never])).toHaveLength(2);
  });

  it("keeps every leak toggle labelled with a sprint-scope check", () => {
    for (const toggle of LEAK_TOGGLES) {
      expect(toggle.label.length).toBeGreaterThan(3);
      expect(toggle.check.length).toBeGreaterThan(20);
      expect(toggle.check).not.toMatch(/save|waste|%|guarantee/i);
    }
  });

  it("models $0 at the default 0% assumptions and charges sequentially after that", () => {
    const zero = estimateLeaks(10_000, { redundantPct: 0, routingPct: 0, cacheContextPct: 0 });
    expect(zero.monthlySavings).toBe(0);
    expect(zero.annualSavings).toBe(0);
    const modelled = estimateLeaks(10_000, { redundantPct: 10, routingPct: 10, cacheContextPct: 10 });
    // Sequential: 1000 + 900 + 810 = 2710, never 3000 (no double-counting).
    expect(modelled.monthlySavings).toBeCloseTo(2710, 5);
    expect(modelled.optimizedSpend).toBeCloseTo(7290, 5);
  });

  it("maps ballpark spend onto assessment bands at the boundaries", () => {
    expect(spendBandFor(0)).toBe("under-1k");
    expect(spendBandFor(999)).toBe("under-1k");
    expect(spendBandFor(1000)).toBe("1k-5k");
    expect(spendBandFor(4999)).toBe("1k-5k");
    expect(spendBandFor(5000)).toBe("5k-25k");
    expect(spendBandFor(24999)).toBe("5k-25k");
    expect(spendBandFor(25000)).toBe("25k-100k");
    expect(spendBandFor(100000)).toBe("100k-plus");
  });

  it("builds a summary that fits the form limit and passes assessment validation", () => {
    const summary = buildEstimatorSummary({
      providers: ["openai", "anthropic", "cursor"],
      leaks: ["retries", "context"],
      monthlySpend: 5000,
      assumptions: { redundantPct: 5, routingPct: 0, cacheContextPct: 2 },
    });
    expect(summary.length).toBeLessThanOrEqual(600);
    expect(summary).toContain("Estimator summary");
    expect(summary).toContain("not a measurement");

    const data = new FormData();
    data.set("bot-field", "");
    data.set("name", "Estimator Tester");
    data.set("email", "tester@example.com");
    data.set("company", "Example Co");
    data.set("monthly_spend", "5k-25k");
    data.append("providers[]", "openai");
    data.set("primary_challenge", "spend-visibility");
    data.set("billing_summary", summary);
    const result = validateAssessment(data);
    expect(result.ok).toBe(true);
  });

  it("renders the estimator section on the homepage with honest defaults", () => {
    const home = render("/");
    expect(home).toContain('id="estimator"');
    expect(home).toContain("Where does your AI spend leak?");
    expect(home).toContain("Pick a provider above to see the first checks in a sprint.");
    expect(home).toContain("Not a measurement or a promise.");
    expect(home).toContain('href="/assessment?from=estimator"');
    expect(home).not.toMatch(/you are wasting|average company saves|guaranteed saving/i);
  });

  // Regression guard (preview QA crash): state updaters run after the event
  // dispatch, when e.currentTarget is null. Slider values must be captured
  // synchronously in the handler, and side effects must not live in updaters.
  it("captures slider values synchronously instead of reading currentTarget in updaters", () => {
    const src = readFileSync(new URL("../src/components/LeakEstimator.tsx", import.meta.url), "utf8");
    expect(src).toContain("const value = Number(e.currentTarget.value);");
    expect(src).not.toMatch(/setAssumptions\(\(prev\)\s*=>\s*\(\{[^}]*currentTarget/);
    expect(src).not.toMatch(/setProviders\(\(prev\)/);
  });
});

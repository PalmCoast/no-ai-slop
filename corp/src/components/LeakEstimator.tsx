import { useId, useRef, useState } from "react";
import { ASSESSMENT_PROVIDERS } from "../../shared/assessment";
import {
  LEAK_DEFAULTS,
  LEAK_TOGGLES,
  SPEND_BAND_LABELS,
  buildEstimatorSummary,
  buildLeakChecklist,
  estimateLeaks,
  spendBandFor,
  type LeakAssumptions,
  type LeakId,
} from "../../shared/leakEstimator";
import "./LeakEstimator.css";

const ESTIMATOR_STORAGE_KEY = "ah_estimator_summary";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type SliderKey = "redundantPct" | "routingPct" | "cacheContextPct";

const ASSUMPTION_SLIDERS: { key: SliderKey; label: string; hint: string }[] = [
  { key: "redundantPct", label: "Redundant runs you could cut (%)", hint: "Duplicate jobs and runaway retries." },
  { key: "routingPct", label: "Routing to smaller models (%)", hint: "Routine work on a lower-cost model." },
  { key: "cacheContextPct", label: "Cache and context (%)", hint: "Less repeated context per run." },
];

function capture(event: string, props: object) {
  try {
    const ph = (window as Window & { posthog?: { capture?: (e: string, p: object) => void } }).posthog;
    ph?.capture?.(event, { page: "/", ...props });
  } catch {
    // Analytics never interrupt the estimator.
  }
}

export default function LeakEstimator() {
  const id = useId();
  const engaged = useRef(false);
  const completed = useRef(false);
  const [providers, setProviders] = useState<string[]>([]);
  const [leaks, setLeaks] = useState<LeakId[]>([]);
  const [monthlySpend, setMonthlySpend] = useState<number>(LEAK_DEFAULTS.monthlySpend);
  const [assumptions, setAssumptions] = useState<LeakAssumptions>({
    redundantPct: LEAK_DEFAULTS.redundantPct,
    routingPct: LEAK_DEFAULTS.routingPct,
    cacheContextPct: LEAK_DEFAULTS.cacheContextPct,
  });

  const band = spendBandFor(monthlySpend);
  const checklist = buildLeakChecklist(providers, leaks);
  const estimate = estimateLeaks(monthlySpend, assumptions);
  const anyAssumption = assumptions.redundantPct + assumptions.routingPct + assumptions.cacheContextPct > 0;

  function trackEngaged() {
    if (engaged.current) return;
    engaged.current = true;
    capture("estimator_engaged", {});
  }

  function trackComplete(nextProviders: string[]) {
    if (completed.current || nextProviders.length === 0) return;
    completed.current = true;
    capture("estimator_complete", {
      providers: nextProviders.length,
      spend_band: band,
      leak_count: leaks.length,
    });
  }

  function toggleProvider(value: string) {
    trackEngaged();
    const next = providers.includes(value) ? providers.filter((p) => p !== value) : [...providers, value];
    setProviders(next);
    trackComplete(next);
  }

  function toggleLeak(leak: LeakId) {
    trackEngaged();
    setLeaks((prev) => (prev.includes(leak) ? prev.filter((l) => l !== leak) : [...prev, leak]));
  }

  function carryIntoAssessment() {
    trackEngaged();
    capture("estimator_cta_click", {
      providers: providers.length,
      spend_band: band,
      leak_count: leaks.length,
      from: "estimator",
    });
    try {
      sessionStorage.setItem(
        ESTIMATOR_STORAGE_KEY,
        buildEstimatorSummary({ providers, leaks, monthlySpend, assumptions }),
      );
    } catch {
      // Storage can be unavailable; the assessment still works without the summary.
    }
  }

  return (
    <section className="leak-estimator" id="estimator" aria-labelledby={`${id}-title`}>
      <div className="container">
        <p className="leak-estimator__eyebrow">AI spend leak estimator</p>
        <h2 id={`${id}-title`}>Where does your AI spend leak?</h2>
        <p className="leak-estimator__intro">
          Pick your providers, drag to your rough monthly spend, and mark what you have noticed. We will show you
          where we would look first in a sprint. Nothing you enter here is sent anywhere — counts only, no sign-up.
        </p>

        <div className="leak-estimator__grid">
          <div className="leak-estimator__inputs">
            <fieldset>
              <legend>1 · Your providers and tools</legend>
              <div className="leak-estimator__chips" role="group" aria-label="AI providers and tools">
                {ASSESSMENT_PROVIDERS.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className="leak-chip"
                    aria-pressed={providers.includes(value)}
                    onClick={() => toggleProvider(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>2 · Rough monthly AI spend</legend>
              <label htmlFor={`${id}-spend`}>
                About <strong>{dollars.format(monthlySpend)}/mo</strong> <span className="leak-estimator__band">({SPEND_BAND_LABELS[band]})</span>
              </label>
              <input
                id={`${id}-spend`}
                type="range"
                min={500}
                max={100000}
                step={250}
                value={monthlySpend}
                onChange={(e) => {
                  trackEngaged();
                  setMonthlySpend(Number(e.currentTarget.value));
                }}
              />
              <p className="leak-estimator__hint">A ballpark is enough. This only scales your own what-if below.</p>
            </fieldset>

            <fieldset>
              <legend>3 · What have you noticed?</legend>
              <div className="leak-estimator__chips" role="group" aria-label="What you have noticed">
                {LEAK_TOGGLES.map(({ id: leakId, label }) => (
                  <button
                    key={leakId}
                    type="button"
                    className="leak-chip"
                    aria-pressed={leaks.includes(leakId)}
                    onClick={() => toggleLeak(leakId)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>4 · Model your own what-if (optional)</legend>
              <p className="leak-estimator__hint">
                All three start at 0%. Drag one only to model a guess of your own — these are your numbers, not
                findings and not a savings promise.
              </p>
              {ASSUMPTION_SLIDERS.map(({ key, label, hint }) => (
                <div className="leak-estimator__slider" key={key}>
                  <label htmlFor={`${id}-${key}`}>
                    {label}: <strong>{assumptions[key]}%</strong>
                  </label>
                  <input
                    id={`${id}-${key}`}
                    type="range"
                    min={0}
                    max={30}
                    step={1}
                    value={assumptions[key]}
                    onChange={(e) => {
                      trackEngaged();
                      const value = Number(e.currentTarget.value);
                      setAssumptions((prev) => ({ ...prev, [key]: value }));
                    }}
                  />
                  <p className="leak-estimator__hint">{hint}</p>
                </div>
              ))}
            </fieldset>
          </div>

          <div className="leak-estimator__results" aria-live="polite">
            <h3>Where we would look first</h3>
            {providers.length === 0 && leaks.length === 0 ? (
              <p className="leak-estimator__empty">Pick a provider above to see the first checks in a sprint.</p>
            ) : (
              <ol className="leak-estimator__list">
                {checklist.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ol>
            )}

            <div className="leak-estimator__math">
              <h3>Your what-if, in dollars</h3>
              {anyAssumption ? (
                <dl>
                  <div>
                    <dt>Illustrative monthly saving</dt>
                    <dd>{dollars.format(estimate.monthlySavings)}/mo</dd>
                  </div>
                  <div>
                    <dt>Illustrative annual saving</dt>
                    <dd>{dollars.format(estimate.annualSavings)}</dd>
                  </div>
                  <div>
                    <dt>Optimized spend</dt>
                    <dd>{dollars.format(estimate.optimizedSpend)}/mo</dd>
                  </div>
                </dl>
              ) : (
                <p>
                  At 0% assumptions this models <strong>{dollars.format(0)}</strong>. Drag a slider in step 4 to
                  model your own what-if — the sprint measures your real baseline from billing and run logs.
                </p>
              )}
              <p className="leak-estimator__hint">
                Illustrative arithmetic at your rates only (redundant first, then routing, then cache/context — no
                double-counting). Not a measurement or a promise.
              </p>
            </div>

            <a
              className="leak-estimator__cta"
              href="/assessment?from=estimator"
              data-ph-cta="assessment"
              data-ph-from="estimator"
              onClick={carryIntoAssessment}
            >
              Carry this into the free assessment <span aria-hidden="true">→</span>
            </a>
            <p className="leak-estimator__hint">
              Your selections prefill the assessment summary for you to edit. Prefer sending the bill itself?{" "}
              <a href="/send-your-bill?from=estimator" data-ph-cta="send-bill" data-ph-from="estimator">
                Request a bill-only review
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

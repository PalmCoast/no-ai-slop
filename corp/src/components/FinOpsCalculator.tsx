import { useId, useRef, useState } from "react";
import {
  calculateFinOps,
  FINOPS_DEFAULTS,
  FINOPS_MAX_MONTHLY_SPEND,
  FINOPS_SCENARIOS,
  FINOPS_SPRINT_COST,
  type FinOpsInputs,
  type FinOpsScenario,
} from "../../shared/finopsCalculator";
import "./FinOpsCalculator.css";

type FieldKey = keyof FinOpsInputs | "workflowCount" | "monthlyVolume";
type Field = {
  key: FieldKey;
  label: string;
  hint: string;
  error: string;
  min: number;
  max: number;
  step: number;
  optional?: boolean;
};

const spendFields: Field[] = [
  {
    key: "monthlySpend",
    label: "Monthly AI spend (USD)",
    hint: "Use a recent bill for the workflows in scope.",
    error: "Enter a nonnegative amount in dollars and cents.",
    min: 0,
    max: FINOPS_MAX_MONTHLY_SPEND,
    step: 0.01,
  },
  {
    key: "redundantPct",
    label: "Redundant execution (%)",
    hint: "Share of spend you could avoid by removing duplicate runs or unnecessary retries.",
    error: "Enter a percentage from 0 to 100 with up to two decimal places.",
    min: 0,
    max: 100,
    step: 0.01,
  },
  {
    key: "routingPct",
    label: "Model routing (%)",
    hint: "Share of remaining spend you could save by using lower-cost models where quality holds.",
    error: "Enter a percentage from 0 to 100 with up to two decimal places.",
    min: 0,
    max: 100,
    step: 0.01,
  },
  {
    key: "cacheContextPct",
    label: "Cache and context (%)",
    hint: "Share of remaining spend you could save by caching or sending less context.",
    error: "Enter a percentage from 0 to 100 with up to two decimal places.",
    min: 0,
    max: 100,
    step: 0.01,
  },
];

const workflowFields: Field[] = [
  {
    key: "workflowCount",
    label: "Workflow count",
    hint: "How many workflows the spend covers.",
    error: "Enter a nonnegative whole number.",
    min: 0,
    max: Number.MAX_SAFE_INTEGER,
    step: 1,
  },
  {
    key: "monthlyVolume",
    label: "Average monthly volume",
    hint: "Typical runs per month across those workflows.",
    error: "Enter a nonnegative number with up to two decimal places or leave it blank.",
    min: 0,
    max: Number.MAX_SAFE_INTEGER,
    step: 0.01,
    optional: true,
  },
];

const defaultValues: Record<FieldKey, string> = {
  monthlySpend: String(FINOPS_DEFAULTS.monthlySpend),
  redundantPct: String(FINOPS_DEFAULTS.redundantPct),
  routingPct: String(FINOPS_DEFAULTS.routingPct),
  cacheContextPct: String(FINOPS_DEFAULTS.cacheContextPct),
  workflowCount: "3",
  monthlyVolume: "",
};

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const cents = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const months = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const sprintCost = dollars.format(FINOPS_SPRINT_COST);

function formatMoney(value: number): string {
  if (value > 0 && value < 0.01) return "<$0.01";
  if (value < 0 && value > -0.01) return ">−$0.01";
  return value !== 0 && Math.abs(value) < 100 ? cents.format(value) : dollars.format(value);
}

function formatPayback(value: number | null): string {
  if (value === null) return "No payback";
  if (value < 0.1) return "Less than 0.1 months";
  const formatted = months.format(value);
  return `${formatted} ${formatted === "1" ? "month" : "months"}`;
}

type FieldValue = { value: string; valid: boolean };

export default function FinOpsCalculator() {
  const id = useId();
  const engaged = useRef(false);
  const [values, setValues] = useState<Partial<Record<FieldKey, FieldValue>>>({});
  const [scenario, setScenario] = useState<FinOpsScenario>("expected");

  function trackEngagement() {
    if (engaged.current) return;
    engaged.current = true;
    try {
      const { posthog } = window as Window & { posthog?: { capture?: (event: string, properties: object) => void } };
      posthog?.capture?.("finops_calculator_engaged", { page: "/", $current_url: `${window.location.origin}/` });
    } catch {
      // Analytics never interrupt the calculator.
    }
  }

  function fieldValue(key: FieldKey): FieldValue {
    return values[key] ?? { value: defaultValues[key], valid: true };
  }

  function renderField(field: Field) {
    const fieldId = `${id}-${field.key}`;
    const { value, valid } = fieldValue(field.key);
    return (
      <div className="finops-calc__field" key={field.key}>
        <label htmlFor={fieldId}>
          {field.label}
          {field.optional && <span className="finops-calc__optional"> (optional)</span>}
        </label>
        <input
          id={fieldId}
          type="number"
          inputMode={field.step === 1 ? "numeric" : "decimal"}
          min={field.min}
          max={field.max}
          step={field.step}
          required={!field.optional}
          autoComplete="off"
          aria-invalid={valid ? undefined : true}
          aria-describedby={`${fieldId}-hint${valid ? "" : ` ${fieldId}-error`}`}
          value={value}
          onChange={({ currentTarget }) => {
            trackEngagement();
            const next = { value: currentTarget.value, valid: currentTarget.validity.valid };
            setValues((previous) => ({ ...previous, [field.key]: next }));
          }}
        />
        <p id={`${fieldId}-hint`} className="finops-calc__hint">{field.hint}</p>
        {!valid && <p id={`${fieldId}-error`} className="finops-calc__error">{field.error}</p>}
      </div>
    );
  }

  const estimate = spendFields.every(({ key }) => fieldValue(key).valid)
    ? calculateFinOps({
      monthlySpend: Number(fieldValue("monthlySpend").value),
      redundantPct: Number(fieldValue("redundantPct").value),
      routingPct: Number(fieldValue("routingPct").value),
      cacheContextPct: Number(fieldValue("cacheContextPct").value),
    }, scenario)
    : null;

  return (
    <section className="finops-calc" id="calculator" aria-labelledby={`${id}-heading`}>
      <div className="container">
        <header className="finops-calc__header">
          <p className="finops-calc__eyebrow">AI FinOps Calculator</p>
          <h2 id={`${id}-heading`}>What could you save on AI?</h2>
          <p>Start with the example below, then enter your own spend and assumptions. Your entries stay in this browser.</p>
        </header>

        <div className="finops-calc__layout">
          <div className="finops-calc__inputs">
            <fieldset>
              <legend>Spend and savings assumptions</legend>
              <div className="finops-calc__fields">{spendFields.map(renderField)}</div>
            </fieldset>
            <fieldset className="finops-calc__context">
              <legend>Workflow context</legend>
              <p className="finops-calc__hint">These fields describe your scope. They don’t change the savings estimate.</p>
              <div className="finops-calc__fields">{workflowFields.map(renderField)}</div>
            </fieldset>
          </div>

          <div className="finops-calc__results">
            <fieldset>
              <legend>Savings scenario</legend>
              <div className="finops-calc__scenarios">
                {Object.values(FINOPS_SCENARIOS).map(({ id: scenarioId, label, multiplier }) => (
                  <label key={scenarioId} className="finops-calc__scenario">
                    <input
                      type="radio"
                      name={`${id}-scenario`}
                      checked={scenario === scenarioId}
                      onChange={() => {
                        trackEngagement();
                        setScenario(scenarioId);
                      }}
                    />
                    <span>{label}<small>{multiplier}× rates</small></span>
                  </label>
                ))}
              </div>
            </fieldset>

            <p className="finops-calc__sr-only" role="status" aria-atomic="true">
              {estimate
                ? `${FINOPS_SCENARIOS[scenario].label} estimate: ${formatMoney(estimate.monthlySavings)} monthly savings and ${formatMoney(estimate.annualSavings)} annual savings.`
                : "Savings estimate unavailable. Check your spend and percentage inputs."}
            </p>
            {estimate ? (
              <dl className="finops-calc__metrics">
                <div className="finops-calc__primary-metric">
                  <dt>Estimated monthly savings</dt>
                  <dd>{formatMoney(estimate.monthlySavings)}</dd>
                </div>
                <div><dt>Estimated annual savings</dt><dd>{formatMoney(estimate.annualSavings)}</dd></div>
                <div><dt>Optimized monthly spend</dt><dd>{formatMoney(estimate.optimizedSpend)}</dd></div>
                <div><dt>Sprint payback</dt><dd>{formatPayback(estimate.paybackMonths)}</dd></div>
                <div><dt>First-year net after sprint</dt><dd>{formatMoney(estimate.firstYearNet)}</dd></div>
              </dl>
            ) : (
              <p className="finops-calc__unavailable">Enter valid spend and percentages to see your estimate.</p>
            )}

            <p className="finops-calc__caveat">Estimates only. Payback and first-year net include the {sprintCost} one-time sprint fee.</p>
            <a className="finops-calc__cta" href="/assessment?from=calculator" data-ph-cta="assessment" data-ph-from="calculator">
              Get an AI spend assessment <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="finops-calc__method">
          <h3>How the estimate works</h3>
          <p>We remove redundant execution first, then apply routing to what remains, then apply cache and context savings to the next balance. This keeps the same dollars from being counted twice. Low uses half your rates, Expected uses the rates you enter, and High uses 1.5 times those rates, with each rate capped at 100%.</p>
          <p>Annual savings are 12 months at the same spend and savings rate. Sprint payback divides {sprintCost} by monthly savings, and first-year net subtracts {sprintCost} from annual savings. Both assume savings start immediately and exclude other costs. These are estimates, not promises or measured results.</p>
        </div>
      </div>
    </section>
  );
}

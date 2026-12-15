import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ASSESSMENT_CHALLENGES,
  ASSESSMENT_EMAIL_PATTERN,
  ASSESSMENT_FIELDS,
  ASSESSMENT_FORM_NAME,
  ASSESSMENT_LIMITS,
  ASSESSMENT_PATH,
  ASSESSMENT_PROVIDERS,
  ASSESSMENT_SPEND,
  ASSESSMENT_THANKS_PATH,
  assessmentAttribution,
  postAssessment,
  validateAssessment,
  type AssessmentErrors,
  type AssessmentEvent,
  type AssessmentField,
} from "../../shared/assessment";
import { ASSESSMENT_FAQS } from "../../shared/faqs";
import FaqList from "../components/FaqList";
import "./assessment.css";

const FIELD = ASSESSMENT_FIELDS;

function fieldId(name: AssessmentField) {
  return `assessment-${name === FIELD.providers ? "providers" : name}`;
}

function trackAssessment(event: AssessmentEvent) {
  try {
    const ph = (window as Window & {
      posthog?: { capture?: (name: AssessmentEvent, props: object, options: object) => void };
    }).posthog;
    const qs = new URLSearchParams(window.location.search);
    ph?.capture?.(event, {
      ...assessmentAttribution(window.location.search),
      product: "assessment",
      price: 0,
      price_currency: "USD",
      billing: "once",
      utm_source: qs.get("utm_source") || "",
      utm_medium: qs.get("utm_medium") || "",
      utm_campaign: qs.get("utm_campaign") || "",
      utm_content: qs.get("utm_content") || "",
      utm_term: qs.get("utm_term") || "",
      referrer: document.referrer.slice(0, 500),
      $current_url: `${window.location.origin}${ASSESSMENT_PATH}`,
    }, { send_instantly: true, transport: "sendBeacon" });
  } catch {
    // Analytics must not block intake.
  }
}

export default function Assessment() {
  const formRef = useRef<HTMLFormElement>(null);
  const nextFocus = useRef<string | null>(null);
  const began = useRef(false);
  const inFlight = useRef(false);
  const [errors, setErrors] = useState<AssessmentErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [estimatorPrefilled, setEstimatorPrefilled] = useState(false);
  const sending = status === "sending";

  useEffect(() => {
    // Keep native validation in the prerendered, no-JavaScript version.
    if (formRef.current) formRef.current.noValidate = true;
  }, []);

  useEffect(() => {
    // Home leak estimator hands off its summary here; the visitor reviews it before sending.
    try {
      const summary = sessionStorage.getItem("ah_estimator_summary");
      if (!summary) return;
      const field = formRef.current?.elements.namedItem(FIELD.summary);
      if (field instanceof HTMLTextAreaElement && !field.value) {
        field.value = summary.slice(0, ASSESSMENT_LIMITS.summary);
        setEstimatorPrefilled(true);
      }
    } catch {
      // Storage unavailable: the form still works without the summary.
    }
  }, []);

  useEffect(() => {
    if (!nextFocus.current) return;
    const field = formRef.current?.elements.namedItem(nextFocus.current);
    if (field instanceof HTMLElement) field.focus();
    nextFocus.current = null;
  }, [errors]);

  function trackBegin() {
    if (began.current) return;
    began.current = true;
    trackAssessment("assessment_begin");
  }

  function onChange(event: FormEvent<HTMLFieldSetElement>) {
    trackBegin();
    const name = (event.target as HTMLInputElement).name as AssessmentField;
    if (!errors[name]) return;
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const result = validateAssessment(new FormData(event.currentTarget));
    if (!result.ok) {
      nextFocus.current = Object.keys(result.errors).find((key) => key !== "bot-field") ?? null;
      setErrors(result.errors);
      setStatus("idle");
      return;
    }

    trackBegin();
    inFlight.current = true;
    setErrors({});
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      await postAssessment(result.body, controller.signal);
    } catch {
      inFlight.current = false;
      setStatus("error");
      return;
    } finally {
      window.clearTimeout(timeout);
    }
    trackAssessment("assessment_submit");
    window.location.assign(ASSESSMENT_THANKS_PATH);
  }

  function fieldProps(name: AssessmentField, hint?: string) {
    return {
      id: fieldId(name),
      name,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": [hint, errors[name] ? `${fieldId(name)}-error` : null].filter(Boolean).join(" ") || undefined,
    };
  }

  function fieldError(name: AssessmentField) {
    return errors[name] && <span className="assessment-error" id={`${fieldId(name)}-error`}>{errors[name]}</span>;
  }

  return (
    <article className="assessment-page section">
      <div className="container assessment-wrap">
        <header className="assessment-intro">
          <p className="eyebrow">AI FinOps</p>
          <h1>Free AI Spend Assessment</h1>
          <p className="lede">
            Tell us what your team spends on AI and what you want to understand. We’ll review your answers and email
            you with what we’d look at first and whether we need more detail.
          </p>
          <p>No payment, billing export, or system access needed. A rough estimate is enough to start.</p>
        </header>

        <form
          ref={formRef}
          className="assessment-form"
          name={ASSESSMENT_FORM_NAME}
          method="POST"
          action={ASSESSMENT_THANKS_PATH}
          onSubmit={onSubmit}
        >
          <input type="hidden" name="form-name" value={ASSESSMENT_FORM_NAME} />
          <p hidden>
            <label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </p>
          <p id="assessment-required" className="assessment-hint">All fields are required unless marked optional.</p>
          <fieldset className="assessment-fields" disabled={sending} onChange={onChange} aria-label="Assessment details" aria-describedby="assessment-required">
            <div className="assessment-field">
              <label htmlFor={fieldId(FIELD.name)}>Name</label>
              <input {...fieldProps(FIELD.name)} type="text" autoComplete="name" required maxLength={ASSESSMENT_LIMITS.name} />
              {fieldError(FIELD.name)}
            </div>
            <div className="assessment-field">
              <label htmlFor={fieldId(FIELD.email)}>Work email</label>
              <input {...fieldProps(FIELD.email)} type="email" autoComplete="email" required maxLength={ASSESSMENT_LIMITS.email} pattern={ASSESSMENT_EMAIL_PATTERN} />
              {fieldError(FIELD.email)}
            </div>
            <div className="assessment-field">
              <label htmlFor={fieldId(FIELD.company)}>Company</label>
              <input {...fieldProps(FIELD.company)} type="text" autoComplete="organization" required maxLength={ASSESSMENT_LIMITS.company} />
              {fieldError(FIELD.company)}
            </div>
            <div className="assessment-field">
              <label htmlFor={fieldId(FIELD.spend)}>Monthly AI spend (USD)</label>
              <select {...fieldProps(FIELD.spend)} required defaultValue="">
                <option value="" disabled>Choose a range</option>
                {ASSESSMENT_SPEND.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              {fieldError(FIELD.spend)}
            </div>
            <div className="assessment-field assessment-field--wide">
              <label htmlFor={fieldId(FIELD.providers)}>AI providers and tools</label>
              <p id="assessment-providers-hint" className="assessment-hint">
                Select all that apply. On a desktop, hold Ctrl or Command to select more than one.
              </p>
              <select {...fieldProps(FIELD.providers, "assessment-providers-hint")} multiple required size={5}>
                {ASSESSMENT_PROVIDERS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              {fieldError(FIELD.providers)}
            </div>
            <div className="assessment-field assessment-field--wide">
              <label htmlFor={fieldId(FIELD.challenge)}>Primary challenge</label>
              <select {...fieldProps(FIELD.challenge)} required defaultValue="">
                <option value="" disabled>Choose what you want to address first</option>
                {ASSESSMENT_CHALLENGES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              {fieldError(FIELD.challenge)}
            </div>
            <div className="assessment-field assessment-field--wide">
              <label htmlFor={fieldId(FIELD.summary)}>Redacted billing summary (optional)</label>
              <p id="assessment-summary-hint" className="assessment-hint">
                Plain text, up to {ASSESSMENT_LIMITS.summary} characters. Approximate totals by provider are enough.
                Do not paste invoices, raw exports, links, passwords, API keys, account or invoice IDs, payment details,
                or customer data.
              </p>
              <textarea {...fieldProps(FIELD.summary, "assessment-summary-hint")} rows={4} maxLength={ASSESSMENT_LIMITS.summary} />
              {estimatorPrefilled && (
                <span className="assessment-hint">Estimator summary added — edit or delete anything before sending.</span>
              )}
              {fieldError(FIELD.summary)}
            </div>
          </fieldset>
          <p className="assessment-hint">
            Netlify Forms receives your request. We use your answers to review it and follow up by email.{" "}
            <a href="/trust#privacy">Read our intake and privacy guidance</a>.
          </p>
          <div className="assessment-actions">
            <button type="submit" className="btn btn-primary" aria-disabled={sending}>
              {status === "error" ? "Retry assessment request" : "Request free assessment"}
            </button>
            <p className="assessment-hint" role="status">{sending ? "Sending your request…" : ""}</p>
          </div>
          {errors["bot-field"] && <p className="assessment-error" role="alert">{errors["bot-field"]}</p>}
          {Object.keys(errors).some((key) => key !== "bot-field" && errors[key as AssessmentField]) && (
            <p className="assessment-error" role="alert">Check the marked fields and try again.</p>
          )}
          {status === "error" && (
            <p className="assessment-error" role="alert">
              We couldn’t confirm that your request was received. Your answers are still here. Please try again.
            </p>
          )}
        </form>

        <section className="assessment-faq" aria-labelledby="assessment-faq-title">
          <h2 id="assessment-faq-title">Questions before you submit</h2>
          <FaqList items={ASSESSMENT_FAQS} />
        </section>
      </div>
    </article>
  );
}

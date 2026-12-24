import { Link } from "react-router-dom";
import FaqList from "../components/FaqList";
import AuthorCard from "../components/AuthorCard";
import Certifications from "../components/Certifications";
import { CONSULT_FAQS } from "../../shared/faqs";
import {
  CONSULT_DISPLAY,
  CONSULT_TEL,
  SPRINT_BUY_LABEL,
  SPRINT_NEXT_STEP,
  sprintCheckoutProps,
  TRIAGE_SCHEDULE_URL,
} from "../../shared/brand";
import { CONCIERGE_NAME, CONCIERGE_PATH, CONCIERGE_PRICE } from "../../shared/concierge";
import { ASSESSMENT_LABEL, SERVICES, SPRINT_DELIVERABLES, assessmentLinkProps } from "../../shared/commercial";
import { IconCheck, IconCopy, IconGauge, IconLayers, IconLoop, IconReport, IconRoute } from "../components/icons";

const FIXES_ICONS = [IconLoop, IconCopy, IconRoute, IconLayers, IconGauge, IconReport] as const;

const FIXES = [
  {
    title: "Loops and runaway retries",
    body: "An agent that retries a failing tool call all night, or two routines that trigger each other. We find them in the run logs and stop them.",
  },
  {
    title: "Drift and redundant runs",
    body: "Scheduled jobs that kept running after the project ended, or three bots doing the same check. We cut them and write down what each one is for.",
  },
  {
    title: "The wrong model on the wrong job",
    body: "Frontier models doing sorting work with no caching. We route the cheap work to cheap models and keep the hard work where it belongs.",
  },
  {
    title: "Context that grows every run",
    body: "Agents that re-read long histories, whole documents and old tool output on every call. We trim what they carry.",
  },
  {
    title: "No caps, no owner",
    body: "Seats and API keys with no limits and nobody watching. We set caps and alerts and name an owner for each one.",
  },
  {
    title: "A report you can hand up",
    body: "What we changed, before and after spend, and what still needs an owner, in plain language your CFO can read.",
  },
] as const;

const DAYS = [
  { title: "Day 1: access and inventory", body: "Kickoff call, scoped access you grant and can revoke, and an inventory of every agent, routine, seat and API key: owner, schedule, model, cost." },
  { title: "Days 2 to 4: fixes", body: "We fix what is burning money in your accounts, with your approval on anything that changes production. Caps and alerts go in." },
  { title: "Day 5: the report", body: "A written report with before and after spend, what we changed, what we left running, and what to watch next." },
  { title: "After: keep it fixed", body: `Stop there, or move to the ${CONCIERGE_PRICE} retainer and we watch spend and failures every business day.` },
] as const;

export default function Consult() {
  return (
    <div className="consult-page">
      <section className="hero consult-hero">
        <div className="hero-media">
          <picture>
            <source media="(max-width: 820px)" srcSet="/brand/consult-operator-800.webp" />
            <img src="/brand/consult-operator.webp" alt="Illustration: gold honeycomb boardroom" width={1400} height={930} fetchPriority="high" decoding="async" />
          </picture>
        </div>
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="dot" /> {SERVICES.sprint.name}
          </div>
          <h1 className="display" style={{ fontSize: "clamp(1.85rem, 4.2vw, 3.1rem)", lineHeight: 1.12 }}>Cut agent spend and stop the loops. $2,500, 5 business days.</h1>
          <p className="lede">
            A fixed-price sprint for CTOs and COOs whose AI bill keeps climbing. Daniel Graham audits your agents, routines
            and seats, fixes what is burning money in your accounts, and hands back a before-and-after report.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" {...sprintCheckoutProps("consult-hero")}>
              {SPRINT_BUY_LABEL}
            </a>
          </div>
          <p className="fine">
            Not sure where to start? <a {...assessmentLinkProps("consult-hero")}>{ASSESSMENT_LABEL}</a>. No credentials or bill upload needed.
          </p>
        </div>
        <aside className="consult-hero-dash" aria-label="What the sprint handoff includes">
          <p className="consult-hero-dash__h">Your handoff includes</p>
          <ul>
            <li><IconCheck className="consult-hero-dash__i" /> Inventory with an owner for each agent, seat and key</li>
            <li><IconCheck className="consult-hero-dash__i" /> Approved fixes shipped in your accounts, caps set</li>
            <li><IconCheck className="consult-hero-dash__i" /> Before-and-after report and runbook</li>
          </ul>
        </aside>
      </section>

      <section className="section" id="what-you-get">
        <div className="container">
          <div className="section-head">
            <h2>What we fix</h2>
            <p>We use invoices and run telemetry to prioritize the issues we can validate and address within the agreed scope.</p>
          </div>
          <div className="trust-grid consult-get">
            {FIXES.map((item, i) => {
              const Icon = FIXES_ICONS[i];
              return (
                <article key={item.title} className="trust">
                  <Icon className="ah-page-icon" />
                  <h3>{item.title}</h3>
                  <p className="muted">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <h2>How the 5 days run</h2>
            <p>The clock starts at kickoff. You approve anything that touches production.</p>
          </div>
          <ol className="steps steps-4">
            {DAYS.map((step, i) => (
              <li key={step.title} className="trust">
                <p className="step-num">{i + 1}</p>
                <h3>{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="container">
          <div className="section-head">
            <h2>Pricing</h2>
            <p>One fixed-price sprint. No retainer required.</p>
          </div>
          <article className="price-card" id="rates">
            <p className="eyebrow">Work with Daniel Graham</p>
            <p className="price-card__lead">
              <span className="rate-amt">{SERVICES.sprint.priceLabel}</span> one time · {SERVICES.sprint.duration}
            </p>
            <ul>{SPRINT_DELIVERABLES.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="muted">Limited to the systems and workflows agreed at kickoff. Excludes ongoing monitoring, new application builds, and changes you have not approved. Provider and third-party fees stay with your accounts.</p>
            <p><Link to="/trust">Review access and production change controls</Link> · <Link to="/evidence">See sample deliverables</Link></p>
            <div className="hero-actions">
              <a className="btn btn-primary" {...sprintCheckoutProps("consult-pricing")}>{SPRINT_BUY_LABEL}</a>
            </div>
            <p className="fine">{SPRINT_NEXT_STEP}</p>
          </article>
          <div className="continuity-bridge">
            <p>
              Want someone watching it every month? See the <Link to={CONCIERGE_PATH}>{CONCIERGE_NAME}</Link>.
            </p>
            <Link className="btn btn-outline" to={CONCIERGE_PATH}>
              See the retainer
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="credentials">
        <div className="container consult-credentials">
          <div className="section-head">
            <h2>Who does the work</h2>
            <p>Daniel Graham leads the sprint. Every credential below has a public verify or badge link.</p>
          </div>
          <AuthorCard linked credentialsHref="#verified-credentials" />
          <Certifications embedded />
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <h2>Questions CTOs and COOs ask</h2>
          </div>
          <FaqList items={CONSULT_FAQS} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container cta-split">
          <div>
            <div className="eyebrow">Free AI Spend Assessment</div>
            <h2 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>
              Start with your spend range.
              <br />
              <em>Find out where to look first.</em>
            </h2>
            <p className="lede">
              Tell us what you run, roughly what it costs, and where you’re seeing problems. We’ll review whether the sprint is a fit.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" {...assessmentLinkProps("consult-final")}>
                {ASSESSMENT_LABEL}
              </a>
              <a className="btn btn-outline" href={`tel:${CONSULT_TEL}`}>
                Call {CONSULT_DISPLAY}
              </a>
              <a href={TRIAGE_SCHEDULE_URL} data-ph-cta="triage" data-ph-from="consult-final">Book a consultation</a>
            </div>
          </div>
          <div className="frame consult-frame">
            <img src="/brand/consult-operator.webp" alt="Illustration: gold honeycomb boardroom" width={1400} height={930} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
    </div>
  );
}

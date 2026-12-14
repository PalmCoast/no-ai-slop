import { Link } from "react-router-dom";
import {
  HOME_H1,
  HOME_LEDE,
  SPRINT_BUY_LABEL,
  SPRINT_NAME,
  SPRINT_NEXT_STEP,
  SPRINT_PRICE,
  sprintCheckoutProps,
} from "../../shared/brand";
import { HOME_FAQS } from "../../shared/faqs";
import "./home.css";

const DELIVERABLES = [
  {
    title: "See what each agent costs",
    body: "An inventory of the agents, scheduled jobs, seats and API keys in scope. Know what runs, who owns it and where the bill comes from.",
  },
  {
    title: "Fix what’s wasting money",
    body: "Stop runaway retries and duplicate jobs. Route simpler work to smaller models, cache repeated work, and set budgets and alerts where supported.",
  },
  {
    title: "Leave with the numbers",
    body: "Get a before-and-after report covering spend, the changes we made, and what your team should watch next.",
  },
] as const;

const TIMELINE = [
  { day: "Day 1", title: "Find the waste", body: "Map the workflows in scope and measure what they cost with scoped access you control." },
  { day: "Days 2–4", title: "Ship approved fixes", body: "Fix the biggest sources of waste in your accounts. You sign off before any change touches production." },
  { day: "Day 5", title: "Hand it back", body: "Compare against the baseline, document what changed, and hand your team the report and runbook." },
] as const;

function BuySprint({ from }: { from: string }) {
  return (
    <a className="sh-buy" {...sprintCheckoutProps(from)}>
      {SPRINT_BUY_LABEL} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <div className="sprint-home" id="route-home">
      <section className="sh-hero" aria-labelledby="sh-headline">
        <div className="container sh-hero-grid">
          <div className="sh-intro">
            <p className="sh-label"><span /> AI operations for funded teams of 30–200</p>
            <h1 id="sh-headline">{HOME_H1}</h1>
            <p className="sh-lede">{HOME_LEDE}</p>
            <div className="sh-actions">
              <BuySprint from="home-hero" />
              <a className="sh-link" href="/send-your-bill/?from=home-hero" data-ph-cta="send-bill" data-ph-from="home-hero">
                Get a free bill review
              </a>
            </div>
            <p className="sh-fine">One-time payment via Stripe. No retainer required.</p>
          </div>

          <aside className="sh-offer" aria-label="Sprint at a glance">
            <div className="sh-offer-top"><span>AgentHive Inc</span><span>01 / Sprint</span></div>
            <h2>{SPRINT_NAME}</h2>
            <div className="sh-price"><strong>{SPRINT_PRICE}</strong><span>USD · fixed price</span></div>
            <ol className="sh-offer-list" aria-label="Sprint milestones">
              {TIMELINE.map(({ day, title }) => <li key={day}><span>{day}</span><strong>{title}</strong></li>)}
            </ol>
            <p>Five business days from kickoff</p>
          </aside>
        </div>
      </section>

      <div className="sh-proof">
        <div className="container sh-proof-inner">
          <p><strong>70+</strong> live AI apps in production</p>
          <p><strong>20+ years</strong> in enterprise IT and telecom</p>
          <p><Link to="/about"><strong>Daniel Graham</strong> · founder and hands-on operator</Link></p>
        </div>
      </div>

      <section className="sh-section sh-light" id="work" aria-labelledby="sh-scope">
        <div className="container">
          <p className="sh-label">01 / Scope</p>
          <h2 id="sh-scope">What your team gets</h2>
          <div className="sh-deliverables">
            {DELIVERABLES.map(({ title, body }, i) => (
              <article key={title}>
                <span aria-hidden="true">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className="sh-fit">
            <p><strong>Good fit:</strong> You already run agents or scheduled AI workflows and can share billing and run logs.</p>
            <p><strong>Out of scope:</strong> New app builds, ongoing monitoring, and 24/7 incident response.</p>
          </div>
        </div>
      </section>

      <section className="sh-section sh-timeline" id="how-it-works" aria-labelledby="sh-how">
        <div className="container sh-split">
          <div>
            <p className="sh-label">02 / Process</p>
            <h2 id="sh-how">Five business days, from kickoff to handoff.</h2>
            <p>{SPRINT_NEXT_STEP}</p>
          </div>
          <ol>
            {TIMELINE.map(({ day, title, body }) => (
              <li key={day}>
                <span>{day}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sh-section sh-light" id="faq" aria-labelledby="sh-faq">
        <div className="container sh-split">
          <div>
            <p className="sh-label">03 / Details</p>
            <h2 id="sh-faq">Before you buy</h2>
            <Link className="sh-link" to="/consult">Read the full sprint scope</Link>
          </div>
          <div className="sh-faqs">
            {HOME_FAQS.map(({ q, a }) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section sh-close" id="pricing" aria-labelledby="sh-price">
        <div className="container sh-split">
          <div>
            <p className="sh-label">The sprint · {SPRINT_PRICE} one time</p>
            <h2 id="sh-price">Know what you’re paying for.</h2>
          </div>
          <div>
            <p>Buy when you’re ready. If you want a second opinion first, send a redacted AI bill under a mutual NDA.</p>
            <div className="sh-actions">
              <BuySprint from="home-close" />
              <a className="sh-link" href="/send-your-bill/?from=home-close" data-ph-cta="send-bill" data-ph-from="home-close">
                Get a free bill review
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

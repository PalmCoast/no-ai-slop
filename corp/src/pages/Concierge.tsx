import { Link } from "react-router-dom";
import AuthorCard from "../components/AuthorCard";
import FaqList from "../components/FaqList";
import { CONCIERGE_FAQS } from "../../shared/faqs";
import { HIVE_CONSULT_PATH, TRIAGE_SCHEDULE_URL } from "../../shared/brand";
import { CONCIERGE_NAME, CONCIERGE_PRICE } from "../../shared/concierge";
import { RETAINER_TERMS } from "../../shared/commercial";
import { IconChat, IconClock, IconMonitor, IconReport } from "../components/icons";

const INCLUDED_ICONS = [IconMonitor, IconClock, IconReport, IconChat] as const;

const STEPS = [
  { title: "Free triage", body: "30 minutes. We look at your bill and your stack and tell you whether to start with the sprint or go straight to the retainer." },
  { title: "Stabilize first", body: "Most teams start with the $2,500 sprint so the retainer begins on a clean, inventoried stack." },
  { title: "Monitoring goes live", body: "Spend and failure alerts on every agent, routine and key we inventoried, routed to us and to the owner you name." },
  { title: "Every month", body: "We fix what breaks, cut what creeps back, and send a spend and reliability report your leadership can read." },
];

const INCLUDED = [
  { k: "Monitoring", h: "Spend and failures", p: "We watch agent spend, failed runs, loops and retries across the stack we inventoried, every business day." },
  { k: "Response", h: "1 business day", p: "Anything we flag or you send gets a reply within 1 business day. Spend spikes and broken production jobs go first." },
  { k: "Reporting", h: "Monthly report", p: "Spend by agent and by team, what failed and why, what we changed, and what we recommend next." },
  { k: "Between reports", h: "Async help", p: "Questions by message or email while they are in front of you. A direct line to the person who did the work, not a ticket queue." },
];

const GOOD_FIT = [
  "You run AI agents, coding assistants or scheduled routines across a team of 30 to 200.",
  "Your AI bill moved last quarter and nobody can say exactly why.",
  "You want one accountable person watching spend and failures, without hiring a full-time AI ops lead.",
  "You want changes approved by your team, not made behind your back.",
];

const NOT_A_FIT = [
  "You want unlimited custom software built. That is a scoped build.",
  "You want a 24/7 pager. Our response time is 1 business day.",
  "You need someone to staff your team or sit in your office.",
  "You only want a one-time clean-up. The $2,500 sprint is the right buy.",
];

function StartButton({ from }: { from: string }) {
  return (
    <a className="btn btn-primary" href={`/assessment?from=${encodeURIComponent(from)}`} data-ph-cta="retainer-inquiry" data-ph-from={from}>
      Discuss the retainer
    </a>
  );
}

export default function Concierge() {
  return (
    <>
      <section className="hero consult-hero">
        <div className="hero-media">
          <picture>
            <source media="(max-width: 820px)" srcSet="/brand/consult-operator-800.webp" />
            <img src="/brand/consult-operator.webp" alt="Illustration: gold honeycomb boardroom" width={1400} height={930} fetchPriority="high" decoding="async" />
          </picture>
        </div>
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="dot" /> {CONCIERGE_NAME} · {CONCIERGE_PRICE}
          </div>
          <h1 className="display" style={{ fontSize: "clamp(1.85rem, 4.2vw, 3.1rem)", lineHeight: 1.12 }}>Someone watching your AI spend and failures, every business day.</h1>
          <p className="lede">
            For CTOs and COOs at funded teams of 30 to 200. Daniel Graham monitors your agents, routines and keys, answers
            within 1 business day, and sends a monthly report.
          </p>
          <div className="hero-actions">
            <StartButton from="ah-retainer-hero" />
            <a className="btn btn-outline" href={TRIAGE_SCHEDULE_URL} data-ph-cta="triage" data-ph-from="concierge-hero">
              Book a consultation
            </a>
          </div>
          <p className="fine">{RETAINER_TERMS}</p>
        </div>
      </section>

      <section className="section" id="included">
        <div className="container">
          <div className="section-head">
            <h2>What you get.</h2>
            <p>Active monitoring with a defined response time, not two calls a month.</p>
          </div>
          <div className="trust-grid consult-offers">
            {INCLUDED.map((item, i) => {
              const Icon = INCLUDED_ICONS[i];
              return (
                <article key={item.h} className="trust">
                  <Icon className="ah-page-icon" />
                  <p className="eyebrow">{item.k}</p>
                  <h3>{item.h}</h3>
                  <p className="muted">{item.p}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="how">
        <div className="container">
          <div className="section-head">
            <h2>How it works.</h2>
            <p>Stabilize once, then keep it stable.</p>
          </div>
          <ol className="steps steps-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="trust">
                <p className="step-num">{i + 1}</p>
                <h3>{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="ops-loop" role="img" aria-label="The monthly monitoring loop: watch spend and failures, flag spikes and broken runs, fix with your approval, send a monthly report, then watch again.">
            <svg viewBox="0 0 880 250" width="880" height="250" aria-hidden="true" focusable="false" className="ops-loop-svg">
              <defs>
                <marker id="ops-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#c9a24d" />
                </marker>
              </defs>
              {[
                { x: 10, t: "Watch", lines: ["Spend + failures,", "every business day"] },
                { x: 240, t: "Flag", lines: ["Spikes, loops,", "broken runs"] },
                { x: 470, t: "Fix", lines: ["With your approval", "before production"] },
                { x: 700, t: "Report", lines: ["Monthly, in plain", "language"] },
              ].map((b) => (
                <g key={b.t}>
                  <rect x={b.x} y={30} width={170} height={104} rx={10} fill="#120f0b" stroke="#4a3d22" strokeWidth={1.5} />
                  <text x={b.x + 85} y={72} textAnchor="middle" fill="#e9c766" fontFamily="Georgia, serif" fontSize={27}>{b.t}</text>
                  <text x={b.x + 85} y={100} textAnchor="middle" fill="#b8b0a1" fontSize={15}>{b.lines[0]}</text>
                  <text x={b.x + 85} y={120} textAnchor="middle" fill="#b8b0a1" fontSize={15}>{b.lines[1]}</text>
                </g>
              ))}
              {[195, 425, 655].map((x) => (
                <line key={x} x1={x} y1={82} x2={x + 32} y2={82} stroke="#c9a24d" strokeWidth={2.5} markerEnd="url(#ops-arrow)" />
              ))}
              <path d="M785,134 L785,196 L95,196 L95,144" fill="none" stroke="#c9a24d" strokeWidth={2} strokeDasharray="6 5" markerEnd="url(#ops-arrow)" />
              <text x={440} y={222} textAnchor="middle" fill="#8f887b" fontSize={15}>then watch again — the loop runs every business day</text>
            </svg>
          </div>
        </div>
      </section>

      <section className="section" id="price">
        <div className="container cta-split">
          <div>
            <div className="eyebrow">The retainer</div>
            <h2 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>
              {CONCIERGE_PRICE}.
              <br />
              <em>Ongoing AI operations.</em>
            </h2>
            <p className="lede">
              You’re not buying hours. You’re buying an operator who owns the bill and the failures, with a response time in
              writing.
            </p>
            <div className="hero-actions">
              <StartButton from="ah-retainer-price" />
              <Link className="btn btn-outline" to={HIVE_CONSULT_PATH}>
                Start with the $2,500 sprint
              </Link>
            </div>
            <p className="fine">{RETAINER_TERMS}</p>
          </div>
          <article className="rate-card">
            <p className="eyebrow">Who it’s for</p>
            <p className="rate-amt">{CONCIERGE_PRICE}</p>
            <p className="muted">
              Engineering and operations leaders at funded teams of 30 to 200 who already pay for models, seats and agents and
              want one person accountable for what they cost and whether they work.
            </p>
            <p className="muted">Not included: unlimited custom software, a 24/7 pager, or staffing your team.</p>
          </article>
        </div>
      </section>

      <section className="section section-alt" id="fit">
        <div className="container">
          <div className="trust-grid bridge-grid">
            <article className="trust">
              <p className="eyebrow">Good fit</p>
              <ul className="cost-list">
                {GOOD_FIT.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="trust">
              <p className="eyebrow">Not a fit</p>
              <ul className="cost-list">
                {NOT_A_FIT.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
          <p className="fine" style={{ marginTop: 18 }}>
            Weighing it against a full-time hire? See <Link to="/concierge/vs-hiring">the retainer vs hiring</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <h2>Questions</h2>
          </div>
          <FaqList items={CONCIERGE_FAQS} />
          <AuthorCard />
        </div>
      </section>
    </>
  );
}

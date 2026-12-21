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
import { ASSESSMENT_LABEL, SERVICES, assessmentLinkProps } from "../../shared/commercial";
import { DANIEL_VERIFIED_TRAINING } from "../../shared/author";
import FinOpsCalculator from "../components/FinOpsCalculator";
import InvestorPartnerRequest from "../components/InvestorPartnerRequest";
import LeakEstimator from "../components/LeakEstimator";
import { IconGauge, IconInventory, IconReport } from "../components/icons";
import "./home.css";

const DELIVERABLE_ICONS = [IconInventory, IconGauge, IconReport] as const;

const EXPLORE_GROUPS = [
  {
    h: "Services",
    links: [
      { href: "/assessment", label: "Free AI Spend Assessment" },
      { href: "/consult", label: "Stabilization Sprint — $2,500" },
      { href: "/concierge", label: "Fractional AI Ops — $3,500/mo" },
      { href: "/concierge/vs-hiring", label: "Retainer vs hiring" },
      { href: "/send-your-bill", label: "Bill-only review" },
    ],
  },
  {
    h: "Assurance",
    links: [
      { href: "/trust", label: "Trust & Security" },
      { href: "/evidence", label: "Evidence & samples" },
      { href: "/disclosure", label: "Disclosure" },
    ],
  },
  {
    h: "Readiness",
    links: [
      { href: "/readiness", label: "Breach & Outage Readiness" },
      { href: "/post-quantum", label: "Post-Quantum Readiness" },
      { href: "/bot-lock", label: "Bot Lock" },
      { href: "/sonaris", label: "Sonaris voice" },
    ],
  },
  {
    h: "Expertise",
    links: [
      { href: "/ai-finops", label: "AI FinOps" },
      { href: "/ai-spend-governance", label: "AI Spend Governance" },
      { href: "/ai-agent-reliability", label: "AI Agent Reliability" },
      { href: "/fractional-ai-ops", label: "Fractional AI Operations" },
    ],
  },
  {
    h: "Company",
    links: [
      { href: "/about", label: "About AgentHive" },
      { href: "/buzz", label: "The Buzz" },
      { href: "/labs", label: "Labs & products" },
      { href: "/rankings", label: "App rankings" },
    ],
  },
] as const;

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
            <p className="sh-label"><span /> AI FinOps &amp; Agent Reliability</p>
            <h1 id="sh-headline">{HOME_H1}</h1>
            <p className="sh-lede">{HOME_LEDE}</p>
            <div className="sh-actions">
              <a className="sh-buy" {...assessmentLinkProps("home-hero")}>{ASSESSMENT_LABEL} <span aria-hidden="true">→</span></a>
              <a className="sh-link" href="/consult" data-ph-cta="sprint-details" data-ph-from="home-hero">Explore the $2,500 sprint</a>
            </div>
            <p className="sh-fine">Fixed pricing. Scoped access. You approve every production change.</p>
          </div>

          <aside className="sh-offer" aria-label="Sprint at a glance">
            <div className="sh-offer-top"><span>AgentHive Inc</span><span>01 / Sprint</span></div>
            <h2>{SPRINT_NAME}</h2>
            <div className="sh-price"><strong>{SPRINT_PRICE}</strong><span>USD · fixed price</span></div>
            <ol className="sh-offer-list" aria-label="Sprint milestones">
              {TIMELINE.map(({ day, title }) => <li key={day}><span>{day}</span><strong>{title}</strong></li>)}
            </ol>
            <div className="sh-offer-chart" aria-hidden="true">
              <svg viewBox="0 0 260 64" role="img" aria-label="Illustrative bars falling from baseline to after controls">
                <rect x="8" y="8" width="34" height="46" fill="#6b5e3a" />
                <rect x="56" y="20" width="34" height="34" fill="#6b5e3a" />
                <rect x="104" y="32" width="34" height="22" fill="#8a773d" />
                <rect x="152" y="40" width="34" height="14" fill="#ffd05a" />
                <rect x="200" y="44" width="34" height="10" fill="#ffd05a" />
                <line x1="0" y1="54" x2="252" y2="54" stroke="#ffd05a" strokeWidth="2" />
              </svg>
              <span>Baseline → after controls. Illustrative layout — your report plots your measured billing.</span>
            </div>
            <p>{SERVICES.sprint.duration}</p>
            <p>No retainer required.</p>
            <a className="sh-link" {...sprintCheckoutProps("home-hero")}>{SPRINT_BUY_LABEL} ↗</a>
          </aside>
        </div>
      </section>

      <div className="sh-proof">
        <div className="container sh-proof-inner">
          <p><strong>Customer approval</strong> before production changes</p>
          <p><strong>20+ years</strong> in enterprise IT and telecom</p>
          <p><Link to="/about"><strong>Daniel Graham</strong> · founder and hands-on operator</Link></p>
        </div>
      </div>

      <LeakEstimator />

      <section className="sh-section sh-light" id="work" aria-labelledby="sh-scope">
        <div className="container">
          <p className="sh-label">01 / Operational problems</p>
          <h2 id="sh-scope">Where agent spend gets out of hand</h2>
          <div className="sh-deliverables">
            {DELIVERABLES.map(({ title, body }, i) => {
              const Icon = DELIVERABLE_ICONS[i];
              return (
                <article key={title}>
                  <Icon className="sh-icon" />
                  <span aria-hidden="true">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              );
            })}
          </div>
          <div className="sh-fit">
            <p><strong>Good fit:</strong> You already run agents or scheduled AI workflows and can share billing and run logs.</p>
            <p><strong>Out of scope:</strong> New app builds, ongoing monitoring, and 24/7 incident response.</p>
          </div>
        </div>
      </section>

      <FinOpsCalculator />

      <section className="sh-section sh-light" id="pricing" aria-labelledby="sh-services">
        <div className="container">
          <p className="sh-label">02 / Services</p>
          <h2 id="sh-services">Assess, stabilize, then keep it running.</h2>
          <div className="sh-deliverables">
            {Object.entries(SERVICES).map(([key, service]) => (
              <article key={key}>
                <span>{service.priceLabel}{key === "sprint" ? " one time" : ""}</span>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                {key === "assessment" ? (
                  <a className="sh-link" {...assessmentLinkProps("home-pricing")}>Start the assessment</a>
                ) : (
                  <a className="sh-link" href={service.path} data-ph-cta={`${key}-details`} data-ph-from="home-pricing">
                    {key === "sprint" ? "See sprint scope" : "See retainer scope"}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section sh-timeline" id="how-it-works" aria-labelledby="sh-how">
        <div className="container sh-split">
          <div>
            <p className="sh-label">03 / Process</p>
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

      <section className="sh-section sh-light" aria-labelledby="sh-evidence">
        <div className="container sh-split">
          <div><p className="sh-label">04 / Evidence</p><h2 id="sh-evidence">See what a handoff looks like.</h2></div>
          <div>
            <p>Review sample deliverables and the methodology we use to compare cost and reliability before and after a change. Samples are illustrative, not customer results.</p>
            <a className="sh-link" href="/evidence" data-ph-cta="evidence" data-ph-from="home">See evidence and sample reports</a>
          </div>
        </div>
      </section>

      <section className="sh-section sh-timeline" aria-labelledby="sh-trust">
        <div className="container sh-split">
          <div><p className="sh-label">05 / Trust</p><h2 id="sh-trust">You stay in control of production.</h2></div>
          <div>
            <p>We start with scoped access you can revoke. We agree on production changes and a rollback path with your team before implementation.</p>
            <a className="sh-link" href="/trust">Review Trust &amp; Security</a>
          </div>
        </div>
      </section>

      <section className="sh-section sh-light" aria-labelledby="sh-founder">
        <div className="container sh-split">
          <div><p className="sh-label">06 / Founder</p><h2 id="sh-founder">Work directly with Daniel Graham.</h2></div>
          <div>
            <p>AgentHive reports more than 20 years of enterprise IT and telecommunications experience for Daniel. He leads the assessment, implementation, and handoff.</p>
            <p><a className="sh-link" href={DANIEL_VERIFIED_TRAINING.url}>Verify: {DANIEL_VERIFIED_TRAINING.name}</a></p>
            <a className="sh-link" href="/about">About the founder</a>
          </div>
        </div>
      </section>

      <section className="sh-section sh-light sh-explore" id="explore" aria-labelledby="sh-explore-title">
        <div className="container">
          <p className="sh-label">07 / Explore</p>
          <h2 id="sh-explore-title">Everything AgentHive, one page away.</h2>
          <div className="sh-explore-grid">
            {EXPLORE_GROUPS.map((group) => (
              <nav key={group.h} aria-label={group.h}>
                <h3>{group.h}</h3>
                {group.links.map((link) => (
                  <a key={link.href} href={link.href} data-ph-cta="explore" data-ph-from="home-explore">{link.label}</a>
                ))}
              </nav>
            ))}
          </div>
          <p className="sh-explore-guides">
            Plain-English guides: <a href="/founder-stack/">founder stack</a> ·{" "}
            <a href="/gifts-for-tech-founders/">gifts for tech founders</a> ·{" "}
            <a href="/startup-website-hosting/">startup website hosting</a> ·{" "}
            <a href="/business-email-new-domain/">business email on a new domain</a> ·{" "}
            <a href="/ads/creative-calculator/">creative calculator</a> ·{" "}
            <a href="/ads/ai-video-ads-for-shopify/">AI video ads for Shopify</a> ·{" "}
            <a href="/muscle-memory-bot-template/">muscle-memory bot template</a> ·{" "}
            <a href="/github-repo-to-windows-exe/">GitHub repo to Windows exe</a>
          </p>
        </div>
      </section>

      <section className="sh-section sh-light" id="faq" aria-labelledby="sh-faq">
        <div className="container sh-split">
          <div>
            <p className="sh-label">08 / Details</p>
            <h2 id="sh-faq">Before you buy</h2>
            <a className="sh-link" href="/consult">Read the full sprint scope</a>
          </div>
          <div className="sh-faqs">
            {HOME_FAQS.map(({ q, a }) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section sh-close" aria-labelledby="sh-price">
        <div className="container sh-split">
          <div>
            <p className="sh-label">Start here · Free assessment</p>
            <h2 id="sh-price">Know what you’re paying for.</h2>
          </div>
          <div>
            <p>Tell us what’s running and what it costs. If you already know the sprint is right for you, buy it directly.</p>
            <div className="sh-actions">
              <a className="sh-buy" {...assessmentLinkProps("home-close")}>{ASSESSMENT_LABEL}</a>
            </div>
            <div className="sh-actions">
              <BuySprint from="home-close" />
              <a className="sh-link" href="/send-your-bill/?from=home-close" data-ph-cta="send-bill" data-ph-from="home-close">
                Request a bill-only review
              </a>
            </div>
          </div>
        </div>
      </section>

      <InvestorPartnerRequest />
    </div>
  );
}

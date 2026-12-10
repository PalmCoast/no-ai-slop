import { Link } from "react-router-dom";
import FdPath from "../components/FdPath";
import AskAiBar from "../components/AskAiBar";
import Certifications from "../components/Certifications";
import FixedPriceOffers from "../components/FixedPriceOffers";
import { B2B_TRUST_LINE, CASE_STUDY_HTML } from "../../shared/b2bCopy";
import { HOME_FAQS } from "../../shared/faqs";
import {
  BOOK_CTA_LABEL,
  CONSULT_DISPLAY,
  CONSULT_TEL,
  FD_CONSULT_URL,
  FD_FREIGHT_URL,
  triageDirectLinkProps,
  FD_NAME,
  FD_URL,
  HERO_EYEBROW,
  HERO_FORM_BUTTON,
  HERO_FORM_MICRO,
  HERO_H1,
  HERO_PAY_FINE,
  HERO_PROOF,
  HOW_IT_WORKS,
  REBUILD_PROOF_H,
  REBUILD_PROOF_P,
  HERO_WHAT,
  INDEXME_BLURB,
  INDEXME_NAME,
  INVOICE_LINE,
  TRIAGE_CTA_LABEL,
} from "../../shared/brand";
import { BUILD_FIRST_HOME_LINKS } from "../../shared/buildFirst";
import { HIVE_SITES, cardHref, cardIsExternal } from "../../shared/portfolio";

const PROOF_SLUGS = ["flick", "indexme", "bot-lock", "sonaris"];

const FIXES = [
  { h: "Loops and retries", p: "Agents that retry a failing call all night, or routines that keep triggering each other." },
  { h: "Drift and redundant runs", p: "Scheduled jobs nobody owns anymore, and three bots doing the same check." },
  { h: "Wrong model, no caching", p: "Frontier models on sorting work, and context that grows on every run." },
  { h: "No caps, no owner", p: "Seats and API keys with no limits, no alerts, and nobody watching the bill." },
];

export default function Home() {
  const proof = HIVE_SITES.filter((site) => PROOF_SLUGS.includes(site.slug));

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img
            src="/brand/queen-full.webp"
            alt="Illustration: AgentHive Inc queen in gold honeycomb armor"
            width={784}
            height={1168}
          />
        </div>
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="dot" /> {HERO_EYEBROW}
          </div>
          <h1 className="display" style={{ fontSize: "clamp(1.85rem, 4.2vw, 3.1rem)", lineHeight: 1.12 }}>
            {HERO_H1}
          </h1>
          <p className="lede">{HERO_WHAT}</p>
          <div className="proto-hero">
            <form className="proto-form" data-proto-hero data-from="hero-primary" action="/triage" method="get" noValidate>
              <input type="email" name="email" required autoComplete="email" placeholder="Work email" aria-label="Work email" />
              <input type="text" name="website_confirm" className="proto-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <button type="submit" className="btn btn-primary">
                {HERO_FORM_BUTTON}
              </button>
            </form>
            <p className="proto-msg" role="alert" />
            <p className="proto-micro">{HERO_FORM_MICRO}</p>
          </div>
          <p className="hero-triage-link">
            <a className="text-link" href="#rebuild" data-ph-cta="see-rebuild" data-ph-from="hero-secondary">
              See a real rebuild (anonymized)
            </a>
          </p>
          <p className="fine">{HERO_PAY_FINE}</p>
          <p className="fine">{HERO_PROOF}</p>
          <p className="fine">
            {B2B_TRUST_LINE}
          </p>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <div className="trust-grid cols-3">
            {HOW_IT_WORKS.map((step, i) => (
              <article key={step.h} className="trust card">
                <h3>{i + 1}. {step.h}</h3>
                <p className="muted">{step.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="rebuild">
        <div className="container">
          <div className="section-head">
            <h2>{REBUILD_PROOF_H}</h2>
            <p>{REBUILD_PROOF_P}</p>
          </div>
          <p className="muted">One fixed price per sprint, agreed after your free 30-minute walkthrough. No hourly meter.</p>
          <p>
            <a className="text-link" href="/send-your-bill/?from=home-rebuild" data-ph-cta="send-bill" data-ph-from="home-rebuild">
              Send your AI bill (NDA), get a written cost read
            </a>
          </p>
        </div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <div className="section-head">
            <h2>Where the money goes</h2>
            <p>The AI bill rarely climbs because of one big mistake. It climbs because of a handful of small ones nobody owns.</p>
          </div>
          <div className="trust-grid cols-2">
            {FIXES.map((f) => (
              <article key={f.h} className="trust card">
                <h3>{f.h}</h3>
                <p className="muted">{f.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="pricing">
        <div className="container">
          <div className="section-head">
            <h2>Three steps, one price each</h2>
            <p>
              <FdPath />
            </p>
          </div>
          <div className="trust-grid cols-3">
            <article className="trust card">
              <p className="eyebrow">01 · Free</p>
              <h3>Architecture &amp; Spend Triage</h3>
              <p className="muted">30 minutes. Bring last month’s bill. We tell you where the waste most likely is and whether the sprint pays for itself.</p>
              <p style={{ marginTop: 12 }}>
                <a className="btn btn-primary" {...triageDirectLinkProps("home-offers")}>
                  Book the triage
                </a>
              </p>
            </article>
            <article className="trust card">
              <p className="eyebrow">02 · $2,500 fixed</p>
              <h3>Agent Audit &amp; Stabilization Sprint</h3>
              <p className="muted">Delivered in 5 business days. We inventory every agent, routine and key, fix the loops, drift and redundant runs in your accounts, set caps, and hand back before-and-after numbers.</p>
              <p style={{ marginTop: 12 }}>
                <a className="btn btn-primary" {...triageDirectLinkProps("ah-home-pricing-sprint")}>
                  {TRIAGE_CTA_LABEL}
                </a>
              </p>
            </article>
            <article className="trust card">
              <p className="eyebrow">03 · $3,500/mo</p>
              <h3>Fractional AI Ops Retainer</h3>
              <p className="muted">Active monitoring of agent spend and failures, a 1-business-day response time, a monthly report, and async help. Month to month.</p>
              <p style={{ marginTop: 12 }}>
                <a className="btn btn-outline" {...triageDirectLinkProps("ah-home-pricing-retainer")}>
                  {TRIAGE_CTA_LABEL}
                </a>
              </p>
            </article>
          </div>
          <p className="fine" style={{ marginTop: 18 }}>{INVOICE_LINE}</p>
          <p className="fine" style={{ marginTop: 8 }}>
            Same offer on <a href={FD_URL}>{FD_NAME}</a>. Building a B2B AI product? See the <a href={FD_CONSULT_URL}>$2,500 sprint</a>. Freight brokerage? See the <a href={FD_FREIGHT_URL}>freight ops proof</a>.
          </p>
        </div>
      </section>

      <FixedPriceOffers from="home" />

      <AskAiBar />

      <section className="section" id="example">
        <div className="container cx" dangerouslySetInnerHTML={{ __html: CASE_STUDY_HTML }} />
      </section>

      <section className="section" id="proof">
        <div className="container">
          <div className="section-head">
            <h2>Shipped and public</h2>
            <p>A few of the 70+ live AI apps we built and run. {INDEXME_NAME} is the {INDEXME_BLURB}. No client names.</p>
          </div>
          <div className="card-grid cols-2">
            {proof.map((site) => {
              const href = cardHref(site);
              const external = cardIsExternal(site);
              return (
                <a
                  key={site.slug}
                  className="card"
                  href={href}
                  {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
                >
                  <h3>{site.name}</h3>
                  <p className="muted">{site.description}</p>
                </a>
              );
            })}
          </div>
          <p className="fine" style={{ marginTop: 18 }}>
            Full public board on <a href="/rankings">Rankings</a>. Weekly briefing on <a href="/buzz">The Buzz</a>.
          </p>
        </div>
      </section>

      <Certifications />

      <section className="section" id="rebuild-guides">
        <div className="container">
          <div className="section-head">
            <h2>Rebuilding your website? Read this first</h2>
          </div>
          <ul>
            {BUILD_FIRST_HOME_LINKS.map((link) => (
              <li key={link.href}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Quick answers</p>
            <h2>AgentHive Inc in six answers</h2>
          </div>
          <dl className="home-faq">
            {HOME_FAQS.map((faq) => (
              <div key={faq.q} className="home-faq-item">
                <dt>{faq.q}</dt>
                <dd>{faq.a}</dd>
              </div>
            ))}
          </dl>
          <p className="fine" style={{ marginTop: 18 }}>
            <a href="/send-your-bill/?from=home-faq" data-ph-cta="send-bill" data-ph-from="home-faq">Send your AI bill</a> ·{" "}
            <a href="/consult">The $2,500 sprint</a> · <a href="/concierge">The $3,500/mo retainer</a> ·{" "}
            <a href="#credentials">Credentials</a> · <a href="/about">About</a>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-box">
            <h2>Bring last month’s AI bill</h2>
            <p>30 minutes, free. You leave knowing where the money most likely goes and whether the sprint is worth it.</p>
            <div className="hero-actions" style={{ justifyContent: "center", marginTop: 18, marginBottom: 0 }}>
              <a className="btn btn-primary" {...triageDirectLinkProps("home-contact")}>
                {BOOK_CTA_LABEL}
              </a>
              <a className="btn btn-outline" href="/consult">
                See the $2,500 sprint
              </a>
            </div>
            <p className="fine" style={{ marginTop: 16 }}>
              Phone <a href={`tel:${CONSULT_TEL}`}>{CONSULT_DISPLAY}</a>
            </p>
          </div>
          <p className="fine pq-quiet" style={{ marginTop: 18, textAlign: "center" }}>
            Stay safe: a calm look at the encryption on your domains.{" "}
            <a href="/post-quantum" data-ph-cta="pq-entry" data-ph-from="home-quiet">
              Post-quantum readiness, from $149
            </a>
          </p>
        </div>
      </section>
      {/* Own-network free tools strip (Marketing own-tools push, 2026-12-10). utm_medium=crosslink so the agreed session SQL counts it. */}
      <aside
        className="fd-free-tools"
        aria-label="Free tools from First Deploy AI"
        style={{ maxWidth: 720, width: "calc(100% - 40px)", margin: "32px auto", padding: "16px 18px", border: "1px solid rgba(127,127,127,.45)", borderRadius: 12, lineHeight: 1.5, boxSizing: "border-box" }}
      >
        <p style={{ margin: "0 0 4px", fontSize: ".8em", letterSpacing: ".06em", textTransform: "uppercase", opacity: 0.8 }}>Free tools from First Deploy AI</p>
        <ul style={{ margin: 0, paddingLeft: "1.2em" }}>
          <li style={{ margin: "0 0 6px" }}>
            <a href="https://firstdeploy.ai/burn-check/?utm_source=xlink-ah&utm_medium=crosslink&utm_campaign=traffic-1208&utm_content=free-tools-strip" style={{ color: "inherit", fontWeight: 700, textDecoration: "underline" }}>AI Burn Check</a>: what your AI agents cost per month and per run.
          </li>
          <li style={{ margin: "0 0 6px" }}>
            <a href="https://firstdeploy.ai/after-hours-lead-loss-calculator/?utm_source=xlink-ah&utm_medium=crosslink&utm_campaign=traffic-1208&utm_content=free-tools-strip" style={{ color: "inherit", fontWeight: 700, textDecoration: "underline" }}>After-hours lead loss calculator</a>: what missed after-hours calls cost a service business.
          </li>
          <li style={{ margin: 0 }}>
            <a href="https://firstdeploy.ai/burn-check/embed/?utm_source=xlink-ah&utm_medium=crosslink&utm_campaign=traffic-1208&utm_content=free-tools-strip" style={{ color: "inherit", fontWeight: 700, textDecoration: "underline" }}>Embed the burn check</a> on your own site, free.
          </li>
        </ul>
      </aside>
    </>
  );
}

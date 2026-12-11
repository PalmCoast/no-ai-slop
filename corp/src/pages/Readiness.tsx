import AuthorCard from "../components/AuthorCard";
import FaqList from "../components/FaqList";
import { CONSULT_TEL, PHONE_DISPLAY } from "../../shared/brand";
import {
  RD_CALL_LABEL,
  RD_CLOSE_BODY,
  RD_CLOSE_HEADLINE,
  RD_COVERS,
  RD_FAQS,
  RD_H1,
  RD_INCIDENTS,
  RD_NAME,
  RD_SCOPE_LABEL,
  RD_SCOPE_URL,
  RD_STEPS,
  RD_SUBHEAD,
  RD_TIERS,
  RD_WHY_CLOSE,
  RD_WHY_INTRO,
  type RdTier,
} from "../../shared/readiness";

/** Buy button: /go/<slug> for no-JS and server-side buy_click; data-product lets buy-link-helper.js fire buy_click and attach client_reference_id + UTMs. */
function BuyButton({ tier, slot, primary }: { tier: RdTier; slot: string; primary?: boolean }) {
  return (
    <a
      className={`btn ${primary ? "btn-primary" : "btn-outline"}`}
      href={`/go/${tier.slug}?from=${slot}`}
      data-product={tier.product}
      data-utm-source="dir"
      data-utm-medium="page"
      data-utm-content={slot}
    >
      {tier.cta}
    </a>
  );
}

function ScopeButton({ slot, primary, label }: { slot: string; primary?: boolean; label?: string }) {
  return (
    <a
      className={`btn ${primary ? "btn-primary" : "btn-outline"}`}
      href={RD_SCOPE_URL}
      target="_blank"
      rel="noopener"
      data-ph-cta="readiness-scope"
      data-ph-from={slot}
    >
      {label ?? RD_SCOPE_LABEL}
    </a>
  );
}

function TierCard({ tier, featured }: { tier: RdTier; featured?: boolean }) {
  return (
    <article className={`trust card pq-tier${featured ? " pq-tier--featured" : ""}`} id={`readiness-${tier.id}`}>
      <p className="eyebrow">{tier.name}</p>
      <p className="pq-price">
        <span className="rate-amt">{tier.price}</span> <span className="muted">{tier.priceNote}</span>
      </p>
      <p className="muted">{tier.blurb}</p>
      <ul className="pq-list">
        {tier.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {tier.slug ? <BuyButton tier={tier} slot={`readiness-${tier.id}-card`} primary={featured} /> : <ScopeButton slot={`readiness-${tier.id}-card`} />}
    </article>
  );
}

export default function Readiness() {
  const check = RD_TIERS[0];
  return (
    <>
      <section className="hero consult-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="dot" /> {RD_NAME} · AgentHive Inc, Palm Coast, FL
          </div>
          <h1 className="display" style={{ fontSize: "clamp(1.85rem, 4.2vw, 3.1rem)", lineHeight: 1.12 }}>
            {RD_H1}
          </h1>
          <p className="lede">{RD_SUBHEAD}</p>
          <div className="hero-actions">
            <BuyButton tier={check} slot="readiness-hero" primary />
            <ScopeButton slot="readiness-hero" label={RD_CALL_LABEL} />
          </div>
        </div>
      </section>

      <section className="section" id="why">
        <div className="container">
          <div className="section-head">
            <h2>Why this matters</h2>
            <p>{RD_WHY_INTRO}</p>
          </div>
          <div className="trust-grid cols-3">
            {RD_INCIDENTS.map((incident) => (
              <article key={incident.source} className="trust">
                <p>
                  <strong>{`${incident.date}: ${incident.text}`}</strong>
                </p>
                <p className="muted">
                  <a href={incident.url} target="_blank" rel="noopener">
                    {incident.source}
                  </a>
                </p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1rem", maxWidth: "42rem" }}>{RD_WHY_CLOSE}</p>
        </div>
      </section>

      <section className="section section-alt" id="covers">
        <div className="container">
          <div className="section-head">
            <h2>What the test covers</h2>
          </div>
          <div className="trust-grid cols-2">
            {RD_COVERS.map((cover) => (
              <article key={cover.title} className="trust">
                <h3>{`${cover.title} ${cover.body}`}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="options">
        <div className="container">
          <div className="section-head">
            <h2>Three ways to test your plan</h2>
          </div>
          <div className="trust-grid cols-3">
            <TierCard tier={RD_TIERS[0]} featured />
            <TierCard tier={RD_TIERS[1]} />
            <TierCard tier={RD_TIERS[2]} />
          </div>
        </div>
      </section>

      <section className="section section-alt" id="how">
        <div className="container">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <ol className="steps steps-4">
            {RD_STEPS.map((step, i) => (
              <li key={step.title} className="trust">
                <p className="step-num">{i + 1}</p>
                <h3>{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <h2>FAQ</h2>
          </div>
          <FaqList items={RD_FAQS} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container cta-split">
          <div>
            <h2 className="display" style={{ fontSize: "clamp(2rem, 4.6vw, 3.2rem)" }}>
              {RD_CLOSE_HEADLINE}
            </h2>
            <p className="lede">{RD_CLOSE_BODY}</p>
            <p className="fine">
              Questions? Call <a href={`tel:${CONSULT_TEL}`}>{PHONE_DISPLAY}</a>.
            </p>
          </div>
          <div className="hero-actions">
            <BuyButton tier={check} slot="readiness-close" primary />
            <ScopeButton slot="readiness-close" label={RD_CALL_LABEL} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AuthorCard />
        </div>
      </section>
    </>
  );
}

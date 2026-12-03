import AuthorCard from "../components/AuthorCard";
import FaqList from "../components/FaqList";
import { CONTACT_EMAIL } from "../../shared/brand";
import {
  PQ_BUNDLES,
  PQ_FAQS,
  PQ_LIMITS,
  PQ_NAME,
  PQ_SCOPE_LABEL,
  PQ_SCOPE_URL,
  PQ_STEPS,
  PQ_TIERS,
  type PqTier,
} from "../../shared/postQuantum";

/** Buy button: /go/<slug> for no-JS and server-side buy_click; data-product lets buy-link-helper.js fire buy_click and attach client_reference_id + UTMs. */
function BuyButton({ tier, slot, primary }: { tier: PqTier; slot: string; primary?: boolean }) {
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

function ScopeButton({ slot, primary }: { slot: string; primary?: boolean }) {
  return (
    <a
      className={`btn ${primary ? "btn-primary" : "btn-outline"}`}
      href={PQ_SCOPE_URL}
      target="_blank"
      rel="noopener"
      data-ph-cta="pq-scope"
      data-ph-from={slot}
    >
      {PQ_SCOPE_LABEL}
    </a>
  );
}

function TierCard({ tier, featured }: { tier: PqTier; featured?: boolean }) {
  return (
    <article className={`trust card pq-tier${featured ? " pq-tier--featured" : ""}`} id={`pq-${tier.id}`}>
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
      {tier.slug ? <BuyButton tier={tier} slot={`pq-${tier.id}-card`} primary={featured} /> : <ScopeButton slot={`pq-${tier.id}-card`} />}
    </article>
  );
}

export default function PostQuantum() {
  const snapshot = PQ_TIERS[0];
  return (
    <>
      <section className="hero consult-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="dot" /> {PQ_NAME} · AgentHive Inc, Palm Coast, FL
          </div>
          <h1 className="display" style={{ fontSize: "clamp(1.85rem, 4.2vw, 3.1rem)", lineHeight: 1.12 }}>
            Know where your encryption stands. Plan the move on your own schedule.
          </h1>
          <p className="lede">
            A call to plan, not a panic. Public guidance from the NSA and the UK National Cyber Security Centre asks
            organizations to inventory the cryptography they rely on, ask vendors for their migration plans, and write a
            transition plan. We do the outside-in check on the domains you own, send a plain-English report in 48 hours,
            and build the written plan if you want one.
          </p>
          <div className="hero-actions">
            <BuyButton tier={snapshot} slot="pq-hero" primary />
            <a className="btn btn-outline" href="#options">
              See all options
            </a>
          </div>
          <p className="fine">
            Advisory work for the domains you own or are authorized to test. Questions? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </section>

      <section className="section" id="options">
        <div className="container">
          <div className="section-head">
            <h2>Pick the depth that fits.</h2>
            <p>Start small. Every step builds on the one before it, and you can stop after any of them.</p>
          </div>
          <div className="trust-grid cols-2">
            <TierCard tier={PQ_TIERS[0]} featured />
            <TierCard tier={PQ_TIERS[1]} />
            <TierCard tier={PQ_TIERS[2]} />
            <TierCard tier={PQ_TIERS[3]} />
          </div>
        </div>
      </section>

      <section className="section section-alt" id="bundle">
        <div className="container">
          <div className="section-head">
            <h2>Already thinking about ransomware exposure?</h2>
            <p>One intake, one scan and one report cover both. Ransomware is today’s fire. The post-quantum move is the scheduled one.</p>
          </div>
          <div className="trust-grid cols-2">
            {PQ_BUNDLES.map((t) => (
              <TierCard key={t.id} tier={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="container">
          <div className="section-head">
            <h2>How it works.</h2>
            <p>Four steps. You stay in control of every one.</p>
          </div>
          <ol className="steps steps-4">
            {PQ_STEPS.map((step, i) => (
              <li key={step.title} className="trust">
                <p className="step-num">{i + 1}</p>
                <h3>{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt" id="limits">
        <div className="container">
          <div className="section-head">
            <h2>What this is, and what it is not.</h2>
            <p>Plain terms, before you buy.</p>
          </div>
          <ul className="pq-list pq-limits">
            {PQ_LIMITS.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <h2>Questions people ask</h2>
          </div>
          <FaqList items={PQ_FAQS} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container cta-split">
          <div>
            <div className="eyebrow">Start small</div>
            <h2 className="display" style={{ fontSize: "clamp(2rem, 4.6vw, 3.2rem)" }}>
              A first look for $149.
            </h2>
            <p className="lede">Enter your domains, confirm you own them, and get a written report in 48 hours.</p>
          </div>
          <div className="hero-actions">
            <BuyButton tier={snapshot} slot="pq-close" primary />
            <ScopeButton slot="pq-close" />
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

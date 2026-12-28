import { useEffect } from "react";
import AuthorCard from "../components/AuthorCard";
import { CONTACT_EMAIL, CONSULT_TEL, PHONE_DISPLAY } from "../../shared/brand";
import {
  RD_CALL_LABEL,
  RD_CLOSE_BODY,
  RD_CLOSE_HEADLINE,
  RD_COVERS,
  RD_FAQS,
  RD_FOR,
  RD_GET,
  RD_H1,
  RD_INCIDENTS,
  RD_LIMITS,
  RD_NAME,
  RD_PROOF,
  RD_SCENARIOS,
  RD_SCOPE_LABEL,
  RD_SCOPE_URL,
  RD_STEPS,
  RD_SUBHEAD,
  RD_TAILNET,
  RD_TAILNET_DOCS,
  RD_TAILNET_HEADLINE,
  RD_TAILNET_INTRO,
  RD_TAILNET_LIMIT,
  RD_TIERS,
  RD_WHY_CLOSE,
  RD_WHY_INTRO,
  type RdTailnetOffer,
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
      data-ph-cta={`readiness-${tier.id}-${tier.amount.replace(/\.00$/, "")}`}
      data-ph-from={slot}
    >
      {tier.cta}
    </a>
  );
}

function ScopeButton({ slot, primary, label, phCta }: { slot: string; primary?: boolean; label?: string; phCta?: string }) {
  return (
    <a
      className={`btn ${primary ? "btn-primary" : "btn-outline"}`}
      href={RD_SCOPE_URL}
      target="_blank"
      rel="noopener"
      data-ph-cta={phCta ?? "readiness-scope"}
      data-ph-from={slot}
    >
      {label ?? RD_SCOPE_LABEL}
    </a>
  );
}

function TierIcon({ tierId }: { tierId: string }) {
  if (tierId === "tabletop") {
    return (
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" className="rdy-ico">
        <rect x="6" y="14" width="36" height="20" rx="10" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="16" cy="24" r="3.2" fill="currentColor" />
        <circle cx="24" cy="24" r="3.2" fill="currentColor" />
        <circle cx="32" cy="24" r="3.2" fill="currentColor" />
        <path d="M12 40h24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (tierId === "authorized") {
    return (
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" className="rdy-ico">
        <rect x="9" y="6" width="26" height="34" rx="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M15 15h14M15 22h14M15 29h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="35" cy="35" r="8" fill="#0c0a07" stroke="currentColor" strokeWidth="2.2" />
        <path d="M31.5 35l2.6 2.6 4.6-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" className="rdy-ico">
      <circle cx="21" cy="21" r="11" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M30 30l9 9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M16.5 21.5l3.2 3.2 6-6.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TIER_ANCHOR: Record<string, string> = {
  check: "tier-card-249",
  tabletop: "tier-card-1500",
  authorized: "tier-card-3500",
};

function TierCard({ tier, featured }: { tier: RdTier; featured?: boolean }) {
  return (
    <article className={`trust card rdy-tier${featured ? " rdy-tier--featured" : ""}`} id={TIER_ANCHOR[tier.id] ?? `tier-card-${tier.id}`}>
      {featured ? <span className="rdy-flag">Includes a live drill</span> : null}
      <TierIcon tierId={tier.id} />
      <p className="eyebrow">{tier.name}</p>
      <p className="rdy-price">
        <span className="rate-amt">{tier.price}</span> <span className="muted">{tier.priceNote}</span>
      </p>
      <p className="muted">{tier.blurb}</p>
      <ul className="rdy-list">
        {tier.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {tier.slug ? (
        <BuyButton tier={tier} slot={`readiness-${tier.id}-card`} primary={featured} />
      ) : (
        <ScopeButton slot={`readiness-${tier.id}-card`} phCta="readiness-authorized-scope" />
      )}
    </article>
  );
}


function TailnetCard({ offer, primary }: { offer: RdTailnetOffer; primary?: boolean }) {
  return (
    <article className="trust card rdy-tier" id={`tier-card-tailnet-${offer.id}`}>
      <p className="eyebrow">{offer.name}</p>
      <p className="rdy-price">
        <span className="rate-amt">{offer.price}</span> <span className="muted">{offer.priceNote}</span>
      </p>
      <p className="muted">{offer.blurb}</p>
      <ul className="rdy-list">
        {offer.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <a
        className={`btn ${primary ? "btn-primary" : "btn-outline"}`}
        href={`/go/${offer.slug}?from=readiness-tailnet-${offer.id}`}
        data-product={offer.product}
        data-checkout={offer.checkout}
        data-utm-source="dir"
        data-utm-medium="page"
        data-utm-content={`readiness-tailnet-${offer.id}`}
        data-ph-cta={`readiness-tailnet-${offer.id}-${offer.price.replace("$", "")}`}
        data-ph-from={`readiness-tailnet-${offer.id}`}
      >
        {offer.cta}
      </a>
    </article>
  );
}

function VendorMap() {
  return (
    <figure className="rdy-map-wrap">
      <svg className="rdy-map" viewBox="0 0 460 444" role="img" aria-labelledby="map-t map-d">
        <title id="map-t">Vendor-dependency map</title>
        <desc id="map-d">Your business at the center, connected to seven things it depends on: cloud, Microsoft 365 or Google, payroll, payments and POS, bank, password manager, and key SaaS.</desc>
        <line x1="230" y1="222" x2="230" y2="50" className="m-line" />
        <line x1="230" y1="222" x2="359.8" y2="114.8" className="m-line" />
        <line x1="230" y1="222" x2="391.8" y2="260.3" className="m-line" />
        <line x1="230" y1="222" x2="302" y2="377" className="m-line" />
        <line x1="230" y1="222" x2="158" y2="377" className="m-line" />
        <line x1="230" y1="222" x2="68.2" y2="260.3" className="m-line" />
        <line x1="230" y1="222" x2="100.2" y2="114.8" className="m-line" />
        <circle cx="230" cy="222" r="62" className="m-core-halo" />
        <circle cx="230" cy="222" r="50" className="m-core" />
        <text x="230" y="219" className="m-core-t" textAnchor="middle">Your</text>
        <text x="230" y="237" className="m-core-t" textAnchor="middle">business</text>
        <rect x="166" y="30" width="128" height="40" rx="20" className="m-node" />
        <text x="230" y="55" className="m-t" textAnchor="middle">Cloud</text>
        <rect x="295.8" y="94.8" width="128" height="40" rx="20" className="m-node" />
        <text x="359.8" y="112.8" className="m-t" textAnchor="middle">Microsoft 365</text>
        <text x="359.8" y="127.8" className="m-t" textAnchor="middle">or Google</text>
        <rect x="327.8" y="240.3" width="128" height="40" rx="20" className="m-node" />
        <text x="391.8" y="265.3" className="m-t" textAnchor="middle">Payroll</text>
        <rect x="238" y="357" width="128" height="40" rx="20" className="m-node" />
        <text x="302" y="382" className="m-t" textAnchor="middle">Payments / POS</text>
        <rect x="94" y="357" width="128" height="40" rx="20" className="m-node" />
        <text x="158" y="382" className="m-t" textAnchor="middle">Bank</text>
        <rect x="4.2" y="240.3" width="128" height="40" rx="20" className="m-node" />
        <text x="68.2" y="265.3" className="m-t" textAnchor="middle">Password manager</text>
        <rect x="36.2" y="94.8" width="128" height="40" rx="20" className="m-node" />
        <text x="100.2" y="119.8" className="m-t" textAnchor="middle">Key SaaS</text>
      </svg>
      <figcaption className="rdy-map-cap">Your vendor-dependency map: for each one, what breaks and the workaround.</figcaption>
    </figure>
  );
}

function StickyCta() {
  useEffect(() => {
    const bar = document.getElementById("rdy-sticky");
    const hero = document.querySelector(".rdy-hero");
    const fin = document.getElementById("start");
    const tiers = document.getElementById("tiers");
    if (!bar || !("IntersectionObserver" in window)) return;
    const st = { h: true, f: false, t: false };
    const anchor = bar.querySelector("a");
    const up = () => {
      const on = !st.h && !st.f && !st.t;
      bar.classList.toggle("on", on);
      bar.setAttribute("aria-hidden", String(!on));
      if (anchor) anchor.tabIndex = on ? 0 : -1;
    };
    const watch = (el: Element | null, key: "h" | "f" | "t") => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        (entries) => {
          st[key] = entries[0]?.isIntersecting ?? false;
          up();
        },
        { threshold: 0.15 },
      );
      obs.observe(el);
      return obs;
    };
    const observers = [watch(hero, "h"), watch(fin, "f"), watch(tiers, "t")].filter(
      (o): o is IntersectionObserver => o !== null,
    );
    return () => observers.forEach((o) => o.disconnect());
  }, []);
  return (
    <div className="rdy-sticky" id="rdy-sticky" aria-hidden="true">
      <span>
        <strong>Readiness Check, $249</strong>Written report in 48 hours
      </span>
      <a
        className="btn btn-primary"
        href="/go/readiness-check?from=readiness-sticky"
        tabIndex={-1}
        data-product="readinesscheck249"
        data-utm-source="dir"
        data-utm-medium="page"
        data-utm-content="readiness-sticky"
        data-ph-cta="readiness-check-249"
        data-ph-from="readiness-sticky"
      >
        Get it
      </a>
    </div>
  );
}

export default function Readiness() {
  const check = RD_TIERS[0];
  const tabletop = RD_TIERS[1];
  return (
    <div className="rdy-page readiness-page">
      <section className="rdy-hero">
        <div className="container rdy-hero-grid">
          <div>
            <div className="eyebrow">
              <span className="dot" /> {RD_NAME} · AgentHive Inc, Palm Coast, FL
            </div>
            <h1 className="display">{RD_H1}</h1>
            <p className="lede">{RD_SUBHEAD}</p>
            <div className="rdy-actions">
              <BuyButton tier={check} slot="readiness-hero" primary />
              <ScopeButton slot="readiness-hero" label={RD_CALL_LABEL} phCta="readiness-call" />
              <a className="btn btn-outline" href="#tiers" data-ph-cta="readiness-compare" data-ph-from="readiness-hero">
                Compare the three tests
              </a>
            </div>
            <p className="fine">
              Advisory work for the domains you own or are authorized to test. Questions? Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
          <VendorMap />
        </div>
      </section>

      <div className="rdy-strip">
        <div className="container">
          <ul>
            {RD_PROOF.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>

      <section className="section" id="why">
        <div className="container">
          <div className="rdy-why">
            <h2 className="rdy-quote">Why this matters</h2>
            <div className="rdy-why-copy">
              <p>{RD_WHY_INTRO}</p>
            </div>
          </div>
          <div className="trust-grid cols-3" style={{ marginTop: "1.25rem" }}>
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

      <section className="section section-alt" id="tiers">
        <div className="container">
          <div className="section-head">
            <h2>Three ways to test your plan</h2>
            <p>Start with a look, rehearse the response, or test hands-on. Each is scoped and written down.</p>
          </div>
          <div className="rdy-tiers">
            <TierCard tier={RD_TIERS[0]} />
            <TierCard tier={RD_TIERS[1]} featured />
            <TierCard tier={RD_TIERS[2]} />
          </div>
          <p className="rdy-note">{RD_STEPS[0].body}</p>
        </div>
      </section>


      <section className="section" id="tailnet">
        <div className="container">
          <div className="section-head">
            <h2>{RD_TAILNET_HEADLINE}</h2>
            <p>{RD_TAILNET_INTRO}</p>
          </div>
          <div className="rdy-tiers rdy-tailnet">
            <TailnetCard offer={RD_TAILNET[0]} primary />
            <TailnetCard offer={RD_TAILNET[1]} />
          </div>
          <p className="rdy-note">
            {RD_TAILNET_LIMIT}{" "}
            <a href={RD_TAILNET_DOCS}>Tailscale docs</a>.
          </p>
        </div>
      </section>

      <section className="section" id="get">
        <div className="container">
          <div className="section-head">
            <h2>What the test covers</h2>
            <p>Everything is written down, so you can hand it to whoever runs your email, payroll or IT.</p>
          </div>
          <div className="trust-grid cols-2">
            {RD_COVERS.map((cover) => (
              <article key={cover.title} className="trust">
                <h3>{`${cover.title} ${cover.body}`}</h3>
              </article>
            ))}
          </div>
          <div className="rdy-get">
            {RD_GET.map((item) => (
              <article key={item.title} className="trust rdy-get-card">
                <span className="tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="muted">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="rdy-scen">
            <h3>The five scenarios in the Tabletop Test</h3>
            <p>A 90-minute guided video drill walks through each one.</p>
            <ol>
              {RD_SCENARIOS.map((scenario) => (
                <li key={scenario}>{scenario}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="how">
        <div className="container">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <ol className="rdy-steps">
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

      <section className="section" id="for">
        <div className="container">
          <div className="section-head">
            <h2>Who it&apos;s for</h2>
            <p>If your day depends on a few outside services, this is for you.</p>
          </div>
          <div className="rdy-for">
            {RD_FOR.map((card) => (
              <article key={card.title} className="trust">
                <h3>{card.title}</h3>
                <p className="muted">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="limits">
        <div className="container">
          <div className="section-head">
            <h2>What this is, and what it is not.</h2>
            <p>Plain terms, before you buy.</p>
          </div>
          <ul className="rdy-limits">
            {RD_LIMITS.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <h2>FAQ</h2>
          </div>
          <div className="faq-list">
            {RD_FAQS.map((faq) => (
              <details key={faq.q} className="trust rdy-faq">
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="start">
        <div className="container">
          <div className="rdy-final">
            <div>
              <div className="eyebrow">Start small</div>
              <h2 className="display">{RD_CLOSE_HEADLINE}</h2>
              <p>{RD_CLOSE_BODY}</p>
              <p className="fine">
                Questions? Call <a href={`tel:${CONSULT_TEL}`}>{PHONE_DISPLAY}</a>.
              </p>
            </div>
            <div className="rdy-final-act">
              <BuyButton tier={check} slot="readiness-close" primary />
              <BuyButton tier={tabletop} slot="readiness-final-tabletop" />
              <ScopeButton slot="readiness-close" label={RD_CALL_LABEL} phCta="readiness-call" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AuthorCard />
        </div>
      </section>

      <StickyCta />
    </div>
  );
}

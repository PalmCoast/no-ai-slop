import AuthorCard from "../components/AuthorCard";
import { DANIEL_BIO } from "../../shared/author";
import { ASSESSMENT_LABEL, POSITIONING, assessmentLinkProps } from "../../shared/commercial";
import {
  BRAND_NAME,
  BRAND_PLACE,
  BRAND_URL,
  CONSULT_DISPLAY,
  CONSULT_TEL,
  FD_NAME,
  FD_URL,
  LEGAL_NAME,
  ADDRESS_LINE,
} from "../../shared/brand";

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container portrait-grid">
          <div className="frame">
            <img
              src="/brand/queen-portrait.webp"
              alt="Illustration: gold honeycomb queen, crown and armor"
              width={784}
              height={1168}
              decoding="async"
            />
          </div>
          <div>
            <div className="eyebrow">
              {BRAND_NAME} · {LEGAL_NAME} · {BRAND_PLACE}
            </div>
            <h1 className="display" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)" }}>
              About {BRAND_NAME}
            </h1>
            <p className="lede">{DANIEL_BIO}</p>
            <p className="muted">
              {BRAND_NAME} provides {POSITIONING}. Daniel leads the work from reviewing spend and run logs to implementing
              approved changes and handing back a runbook your team can use.
            </p>
            <p className="muted">
              Public brand {BRAND_NAME}. Legal name {LEGAL_NAME}. Site{" "}
              <a href={BRAND_URL}>agenthiveinc.com</a>. {ADDRESS_LINE}. This is the Palm Coast shop behind {FD_NAME}.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="contact">
        <div className="container">
          <div className="section-head">
            <h2>Contact</h2>
            <p>Talk to us about a production workload, a stabilization sprint, or ongoing operational support.</p>
          </div>
          <div className="trust-grid">
            <article className="trust">
              <h3>Free AI Spend Assessment</h3>
              <p className="muted">
                <a {...assessmentLinkProps("about-body")}>{ASSESSMENT_LABEL}</a>
              </p>
            </article>
            <article className="trust">
              <h3>
                <a href="/consult">The $2,500 sprint</a> and <a href="/concierge">the $3,500/mo retainer</a>
              </h3>
              <p className="muted">
                {FD_NAME}{" "}
                <a href={`tel:${CONSULT_TEL}`}>{CONSULT_DISPLAY}</a>
                . The sprint is on <a href="/consult">/consult</a>. The monthly retainer is on <a href="/concierge">/concierge</a>.
              </p>
            </article>
            <article className="trust">
              <h3>Address</h3>
              <p className="muted">{ADDRESS_LINE}</p>
            </article>
          </div>
          <div className="hero-actions" style={{ marginTop: 22 }}>
            <a className="btn btn-primary" {...assessmentLinkProps("about-hero")}>
              {ASSESSMENT_LABEL}
            </a>
            <a className="btn btn-outline" href={`tel:${CONSULT_TEL}`}>
              {CONSULT_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container cta-split">
          <AuthorCard />
          <article className="panel">
            <h2>How Daniel works with your team</h2>
            <p className="muted" style={{ margin: "0.6rem 0 1rem" }}>
              You work directly with the person who reviews your infrastructure, proposes changes, and writes the handoff.
            </p>
            <ul className="takeaways">
              <li>
                Call — <a href={`tel:${CONSULT_TEL}`}>{CONSULT_DISPLAY}</a>
              </li>
              <li><a href="/trust">Review access and approval practices</a></li>
              <li><a href="/evidence">Inspect sample deliverables</a></li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container cta-split">
          <div>
            <h2>First Deploy AI and the application portfolio</h2>
            <p className="muted" style={{ margin: "0.8rem 0 1rem" }}>
              {FD_NAME} is our implementation service brand. The application portfolio catalogs separately maintained products
              and experiments.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={FD_URL}>
                {FD_NAME}
              </a>
              <a className="btn btn-outline" href="/labs">
                Explore the portfolio
              </a>
            </div>
          </div>
          <div className="frame">
            <img
              src="/brand/hive-fleet.webp"
              alt="Illustration: gold honeycomb tunnel with a swarm of craft"
              width={1168}
              height={784}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </>
  );
}

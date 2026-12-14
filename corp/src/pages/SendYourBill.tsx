import BillForm from "../components/BillForm";
import { ASSESSMENT_LABEL, assessmentLinkProps } from "../../shared/commercial";
import {
  BILL_CLOSE_BODY,
  BILL_CLOSE_H,
  BILL_CONTACT_HTML,
  BILL_FAQ_HTML,
  BILL_FOOTER,
  BILL_FORM_TITLE,
  BILL_H1,
  BILL_NDA_CLAUSE,
  BILL_NDA_LABEL,
  BILL_REDACT_HTML,
  BILL_RETENTION_HTML,
  BILL_SMALL,
  BILL_SUB,
  BILL_TOP_HTML,
} from "../../shared/b2bCopy";

/** /send-your-bill: Free Triage & Send Your AI Bill (COPY.md section 2, approved 2026-11-27). */
export default function SendYourBill() {
  return (
    <article className="cx-page">
      <section className="section bill-intake">
        <div className="container bill-intake-grid">
          <div>
            <p className="eyebrow">Free AI bill review</p>
            <h1>{BILL_H1}</h1>
            <p className="lede">{BILL_SUB}</p>
            <p className="fine">{BILL_SMALL}</p>
          </div>
          <div id="bill-section">
            <h2>{BILL_FORM_TITLE}</h2>
            <p><a href="#mutual-nda">Read the mutual NDA</a> · <a href="#redact">What to redact</a></p>
            <BillForm from="bill-page" />
          </div>
        </div>
      </section>
      {BILL_TOP_HTML.map((html, i) => (
        <section className={i % 2 ? "section section-alt" : "section"} key={i}>
          <div className="container cx" dangerouslySetInnerHTML={{ __html: html }} />
        </section>
      ))}
      <section className="section section-alt" id="mutual-nda">
        <div className="container cx">
          <h2>Mutual NDA</h2>
          <p>
            <strong>{BILL_NDA_LABEL}</strong>
          </p>
          <blockquote>
            <p>{BILL_NDA_CLAUSE}</p>
          </blockquote>
        </div>
      </section>
      <section className="section" id="retention">
        <div className="container cx" dangerouslySetInnerHTML={{ __html: BILL_RETENTION_HTML }} />
      </section>
      <section className="section section-alt" id="redact">
        <div className="container cx" dangerouslySetInnerHTML={{ __html: BILL_REDACT_HTML }} />
      </section>
      <section className="section" id="faq">
        <div className="container cx" dangerouslySetInnerHTML={{ __html: BILL_FAQ_HTML }} />
      </section>
      <section className="section section-alt" id="book">
        <div className="container cx">
          <h2>{BILL_CLOSE_H}</h2>
          <p className="lede">{BILL_CLOSE_BODY}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#bill-section">Submit a redacted AI bill</a>
            <a className="btn btn-outline" {...assessmentLinkProps("bill-close")}>{ASSESSMENT_LABEL}</a>
          </div>
          <p dangerouslySetInnerHTML={{ __html: BILL_CONTACT_HTML }} />
          <p className="fine">{BILL_FOOTER}</p>
        </div>
      </section>
    </article>
  );
}

import { Link } from "react-router-dom";
import { DANIEL_BIO, DANIEL_JOB_TITLE, DANIEL_NAME, DANIEL_VERIFIED_TRAINING } from "../../shared/author";
import { CONSULT_DISPLAY, CONSULT_TEL } from "../../shared/brand";

export default function AuthorCard({ linked = false }: { linked?: boolean }) {
  return (
    <article className="panel" id="daniel-graham">
      <p className="eyebrow">Founder</p>
      <h2>{DANIEL_NAME}</h2>
      <p className="role">{DANIEL_JOB_TITLE}</p>
      <p style={{ marginTop: 12 }}>{DANIEL_BIO}</p>
      <p className="muted" style={{ marginTop: 12 }}>
        <a href={`tel:${CONSULT_TEL}`}>{CONSULT_DISPLAY}</a>
      </p>
      <p style={{ marginTop: 12 }}>
        <a href={DANIEL_VERIFIED_TRAINING.url}>Verify: {DANIEL_VERIFIED_TRAINING.name}</a>
      </p>
      {linked ? (
        <p style={{ marginTop: 12 }}>
          <Link to="/about">About Daniel Graham</Link>
        </p>
      ) : null}
    </article>
  );
}

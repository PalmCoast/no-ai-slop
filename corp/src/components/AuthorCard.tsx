import { Link } from "react-router-dom";
import { DANIEL_BIO, DANIEL_JOB_TITLE, DANIEL_NAME } from "../../shared/author";
import { CONSULT_DISPLAY, CONSULT_TEL } from "../../shared/brand";
import { CREDENTIAL_SUMMARY, VERIFIED_CREDENTIAL_COUNT } from "../../shared/credentialCatalog";

export default function AuthorCard({
  linked = false,
  credentialsHref = "/consult#verified-credentials",
}: {
  linked?: boolean;
  credentialsHref?: string | null;
}) {
  return (
    <article className="panel author-card" id="daniel-graham">
      <p className="eyebrow">Founder</p>
      <h2>{DANIEL_NAME}</h2>
      <p className="role">{DANIEL_JOB_TITLE}</p>
      <p className="author-card__bio">{DANIEL_BIO}</p>
      <p className="author-card__phone">
        <a href={`tel:${CONSULT_TEL}`}>{CONSULT_DISPLAY}</a>
      </p>
      <div className="author-card__creds">
        <p className="author-card__creds-label">{`${VERIFIED_CREDENTIAL_COUNT} verified credentials`}</p>
        <ul className="author-card__creds-list">
          {CREDENTIAL_SUMMARY.map((item) => (
            <li key={item.issuer}>
              <strong>{item.issuer}</strong>
              <span>{item.count}</span>
            </li>
          ))}
        </ul>
        {credentialsHref ? (
          <p className="author-card__creds-link">
            <a href={credentialsHref}>See the verified credential list</a>
          </p>
        ) : null}
      </div>
      {linked ? (
        <p className="author-card__about">
          <Link to="/about">About Daniel Graham</Link>
        </p>
      ) : null}
    </article>
  );
}

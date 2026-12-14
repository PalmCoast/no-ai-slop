import { PUBLIC_EVIDENCE } from "../../shared/evidence";
import "./trust-evidence.css";

const publishedArtifacts = PUBLIC_EVIDENCE.filter((entry) => entry.kind === "published-artifact");
const illustrativeSamples = PUBLIC_EVIDENCE.filter((entry) => entry.kind === "illustrative-sample");
const clientCaseStudies = PUBLIC_EVIDENCE.filter((entry) => entry.kind === "client-case-study");

export default function Evidence() {
  return (
    <article className="review-page">
      <header className="section review-hero">
        <div className="container">
          <p className="eyebrow">AgentHive Inc · Evidence</p>
          <h1 className="display">Work you can inspect</h1>
          <p className="lede">
            Browse public work or read a sample assessment before sharing your bill. Public artifacts show what exists;
            sample reports show how we work. Neither is proof of a client outcome.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#sample-reports">See the sample report</a>
            <a className="btn btn-outline" href="/trust">Review access and data handling</a>
          </div>
        </div>
      </header>

      <section className="section section-alt" aria-labelledby="sample-reports-title" id="sample-reports">
        <div className="container">
          <h2 id="sample-reports-title">Illustrative sample report</h2>
          <div className="review-grid">
            {illustrativeSamples.map((sample) => (
              <article className="review-card" key={sample.id}>
                <p className="review-label">Illustrative · Synthetic data</p>
                <h3>{sample.title}</h3>
                <p>{sample.summary} Not a client result or a savings promise.</p>
                <ul className="review-links">
                  {sample.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}
                  <li><a href={sample.download} download data-ph-cta="evidence" data-ph-from="sample-download">Download the sample assessment (HTML)</a></li>
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="public-work">
        <div className="container">
          <h2 id="public-work">Published work</h2>
          <div className="review-grid">
            {publishedArtifacts.map((artifact) => (
              <article className="review-card" key={artifact.id}>
                <p className="review-label">Public artifact</p>
                <h3>{artifact.title}</h3>
                <p>{artifact.summary}</p>
                <p className="review-note">{artifact.limit}</p>
                <ul className="review-links">
                  {artifact.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {clientCaseStudies.length > 0 && (
        <section className="section section-alt" aria-labelledby="client-case-studies">
          <div className="container">
            <h2 id="client-case-studies">Client case studies</h2>
            <div className="review-grid">
              {clientCaseStudies.map((study) => (
                <article className="review-card" key={study.id}>
                  <p className="review-label">{study.attribution === "anonymized" ? "Client-approved · Anonymized" : "Client-approved case study"}</p>
                  <h3>{study.title}</h3>
                  <p>{study.summary}</p>
                  <dl>
                    <dt>Industry</dt><dd>{study.industry}</dd>
                    <dt>Scope</dt><dd>{study.scope}</dd>
                    <dt>Architecture</dt><dd>{study.architecture}</dd>
                    <dt>Engagement duration</dt><dd>{study.duration}</dd>
                    <dt>Baseline</dt><dd>{study.baseline}</dd>
                    <dt>What changed</dt><dd>{study.intervention}</dd>
                    <dt>Outcome</dt><dd>{study.outcome}</dd>
                    <dt>Measurement</dt><dd>{study.measurement}</dd>
                    <dt>Limitations</dt><dd>{study.limitations}</dd>
                  </dl>
                  <ul className="review-links">
                    {study.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

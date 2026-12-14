import "./assessment.css";

export default function AssessmentThanks() {
  return (
    <article className="assessment-page section">
      <div className="container assessment-wrap">
        <header className="assessment-intro">
          <p className="eyebrow">Free AI Spend Assessment</p>
          <h1>Thanks for requesting an assessment</h1>
          <p className="lede">
            We’ll review your request and follow up at the work email you provided. If we need more context,
            we’ll tell you what would help and how to share it.
          </p>
          <p>
            There’s nothing else to send right now. If you collect notes for later, stick to approximate totals
            and the providers you use. Keep credentials, account identifiers, and unredacted documents out of email.
          </p>
        </header>
        <div className="assessment-actions">
          <a className="btn btn-primary" href="/">Back to AgentHive</a>
          <a className="assessment-link" href="/trust#privacy">Read our intake and privacy guidance</a>
        </div>
      </div>
    </article>
  );
}

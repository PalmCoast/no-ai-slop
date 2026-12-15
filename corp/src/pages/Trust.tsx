import { CONTACT_EMAIL } from "../../shared/brand";
import { ASSESSMENT_LABEL, assessmentLinkProps } from "../../shared/commercial";
import "./trust-evidence.css";

const SECURITY_CONTACT = `mailto:${CONTACT_EMAIL}`;

export default function Trust() {
  return (
    <article className="review-page">
      <header className="section review-hero">
        <div className="container">
          <p className="eyebrow">AgentHive Inc · Trust</p>
          <h1 className="display">You decide what we can access</h1>
          <p className="lede">
            A bill review needs no system access. For a sprint, start with scoped, revocable read access.
            Anything that changes production waits for your approval.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#privacy">Before you share a bill</a>
            <a className="btn btn-outline" href="/evidence">See public work and a sample report</a>
          </div>
        </div>
      </header>

      <section className="section section-alt" id="privacy" aria-labelledby="privacy-title">
        <div className="container">
          <h2 id="privacy-title">Intake and privacy</h2>
          <div className="review-grid">
            <article className="review-card">
              <h3>Start without a bill</h3>
              <p>
                The free assessment sends your contact details, spend range, provider choices and any redacted
                notes you enter to Netlify Forms. AgentHive uses this information to review and reply to your request.
                The calculator is separate: its inputs are not submitted with the form or sent to analytics.
                The leak estimator keeps your selections in this browser; analytics receives only counts (how many
                providers you picked), never your spend figure. If you carry the estimator summary into the
                assessment, it prefills the optional billing-summary field for you to review before sending.
              </p>
              <p>
                <a {...assessmentLinkProps("trust-privacy")}>{ASSESSMENT_LABEL}</a>. For access or deletion questions,
                contact <a href={SECURITY_CONTACT}>{CONTACT_EMAIL}</a>.
              </p>
            </article>
            <article className="review-card">
              <h3>Send only what the review needs</h3>
              <p>
                Share a redacted export with the billing period, model names, request or token counts, and cost.
                Remove account, invoice, and organization identifiers, project names, and personal details.
                Never send passwords, API keys, payment details, raw prompts, or customer data.
              </p>
              <p><a href="/send-your-bill#redact">Read the redaction guide</a> before using the separate bill-upload form.</p>
            </article>
            <article className="review-card">
              <h3>Know where it goes</h3>
              <p>
                The bill upload sends your work email and file to Netlify Forms. Form handling can involve email
                notifications or follow-up copies. The site also uses PostHog; the bill submission event is
                configured to record submission metadata, not the file or your work email.
              </p>
              <p>
                The upload form does not itself enforce deletion across submissions, email, and working copies.
                Before uploading, confirm who can access the file, where copies may be kept, when they are removed,
                and how deletion can be confirmed if you need that assurance.
              </p>
            </article>
            <article className="review-card">
              <h3>Agree confidentiality before disclosure</h3>
              <p>
                Ask us to agree in writing on permitted use, who needs access, and how information will be
                shared or removed. If you need your own NDA or data-processing terms, raise that before
                sending anything confidential. A client case study needs separate written permission.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="engagement" aria-labelledby="engagement-title">
        <div className="container">
          <h2 id="engagement-title">What to agree before a sprint</h2>
          <p className="review-intro">
            The <a href="/consult">sprint scope</a> starts with read-first access that you grant and can revoke,
            and your approval for production changes. Put the details for your environment in the written scope.
          </p>
          <div className="review-grid">
            <article className="review-card">
              <h3>Scope and access</h3>
              <p>
                List the accounts, repos, and workflows in scope and what stays out. Use read-only billing and
                configuration views where possible. If more access is needed, agree to the role, owner, and
                expiration first. Keep access in your accounts and review what to revoke at handoff.
              </p>
            </article>
            <article className="review-card">
              <h3>Approval and rollback</h3>
              <p>
                Use a pull request or your change record to document the proposed change, evidence, and approver.
                Before rollout, agree who can stop or revert it, how to restore the prior configuration, and which
                cost, quality, or reliability signals trigger rollback. Hand off what changed and what to watch.
              </p>
            </article>
            <article className="review-card">
              <h3>Tools and data boundaries</h3>
              <p>
                Agree which providers are in scope, what data they can receive, and which environments or
                repositories may be used. Specify any restrictions on sending content to external models,
                using it for training, where it is stored, and how long it is kept.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="providers" aria-labelledby="providers-title">
        <div className="container">
          <h2 id="providers-title">Providers on the public site</h2>
          <dl className="review-providers">
            <dt>Netlify</dt><dd>Hosts the corporate site and handles assessment requests and bill uploads through Netlify Forms.</dd>
            <dt>Stripe</dt><dd>Hosts online checkout. Enter payment details there, not in bill intake. The site's webhook is configured to verify Stripe signatures before processing checkout events.</dd>
            <dt>PostHog</dt><dd>Receives site analytics, including page views and checkout attribution.</dd>
          </dl>
          <p className="review-intro">
            These are public-site services, not a complete list of providers for client work or proof of a
            certification. If your review requires a provider list, retention terms, or control documentation,
            ask for the current details before kickoff.
          </p>
        </div>
      </section>

      <section className="section" id="security-contact" aria-labelledby="security-contact-title">
        <div className="container">
          <h2 id="security-contact-title">Security and incident contact</h2>
          <p className="review-intro">
            Report a suspected site security issue or an accidental disclosure to{" "}
            <a href={SECURITY_CONTACT}>{CONTACT_EMAIL}</a>, the{" "}
            <a href="/.well-known/security.txt">published security contact</a>. Include the affected page or
            workflow and when you noticed it. Leave credentials and sensitive attachments out of the first message.
          </p>
          <p className="review-intro">
            For an active engagement, use the incident contacts, escalation path, and response terms agreed
            for that work. The public inbox is not a 24/7 response commitment.
          </p>
        </div>
      </section>
    </article>
  );
}

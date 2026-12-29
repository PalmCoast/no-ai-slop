import { TRIAGE_SCHEDULE_URL } from "../../shared/brand";
import { UF_THANKS_H1 } from "../../shared/umberFinch";

export default function ClaudeDesktopCleanupThanks() {
  return (
    <article className="section uf-thanks">
      <div className="container uf-wrap">
        <p className="eyebrow">Claude Desktop check and cleanup</p>
        <h1 className="display">{UF_THANKS_H1}</h1>
        <p className="lede">
          Thanks for paying $99 for the Claude Desktop check and cleanup on one computer. The next step is to book the
          remote session.
        </p>
        <p>
          Book the session on the same calendar AgentHive uses for consultations. Join from the computer being checked so
          Daniel Graham can inspect that machine with you present.
        </p>
        <p className="uf-cta">
          <a
            className="btn btn-primary"
            href={TRIAGE_SCHEDULE_URL}
            data-ph-cta="triage"
            data-ph-from="cleanup-thanks"
            rel="noopener"
          >
            Book the remote session
          </a>
        </p>
        <p>We never ask for passwords. You type your own sign-in if a sign-in is required.</p>
        <p>Daniel will email you at the address used at checkout.</p>
        <p className="fine">
          Stripe already collected the operating system and cleanup preference at checkout, so there is no intake form on
          this page.
        </p>
      </div>
    </article>
  );
}

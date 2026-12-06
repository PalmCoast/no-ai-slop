import { INVOICE_LINE, TRIAGE_CTA_LABEL, triageGoLinkProps } from "../../shared/brand";

export default function Sonaris() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "46rem" }}>
        <div className="eyebrow">Shipped and public · AgentHive Inc</div>
        <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>
          Speak freely. Answer in any voice.
        </h1>
        <p className="lede">
          Sonaris is a real-time voice layer for an AI assistant. You talk, it waits until you finish, then answers
          out loud in a persona voice while captions and subtitles follow along.
        </p>
        <p>
          The console shows a companion face that reacts as you speak. Your words appear in a bubble, the reply runs
          as subtitles, and every spoken exchange is written to a memory file. You can pick a persona voice, type
          instead of talk, and open the conversation sheet for the full history and memory downloads.
        </p>
        <p>
          Sonaris does not have a custom domain yet, so this page is the listing on agenthiveinc.com. The live app is
          on our Netlify site.
        </p>
        <p style={{ marginTop: 18 }}>
          <a className="btn btn-primary" href="https://sonaris-voice.netlify.app/">
            Open the live Sonaris app
          </a>
        </p>
        <p style={{ marginTop: 28 }}>
          Want a voice layer like this on your own stack? Book a free 30-minute Architecture &amp; Spend Triage.
        </p>
        <p>
          <a className="btn btn-outline" {...triageGoLinkProps("sonaris-page")}>
            {TRIAGE_CTA_LABEL}
          </a>
        </p>
        <p className="fine" style={{ marginTop: 18 }}>
          {INVOICE_LINE} · <a href="/consult">The $2,500 sprint</a> · <a href="/rankings">All public apps</a>
        </p>
      </div>
    </section>
  );
}

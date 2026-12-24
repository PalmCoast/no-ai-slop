import { INVOICE_LINE, TRIAGE_CTA_LABEL, triageGoLinkProps } from "../../shared/brand";

export default function BotLock() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "46rem" }}>
        <div className="eyebrow">Shipped and public · AgentHive Inc</div>
        <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>
          Lock down what your bots can do.
        </h1>
        <p className="lede">
          Bot Lock is AgentHive Inc&rsquo;s control layer for agent and tool access: policy, audit, and least
          privilege, so a bot only does what you allowed.
        </p>
        <p>
          The public site includes a free Bot Lock Check, a browser self-assessment, plus the Field Kit at $49 and
          Pro at $149, both one-time. The Field Kit and Pro include the Bot Lock Playbook and policy YAML templates.
        </p>
        <p>
          There is also a free, MIT-licensed Bot Lock MCP server for local use: an Ed25519 agent identity, an
          AES-256-GCM vault, a signed hash-chained audit log, deny-by-default scope checks, and a kill switch.
        </p>
        <p>
          Before you connect an MCP server, you can run the{" "}
          <a href="https://mcpgatekeeper.agenthiveinc.com/checks/?utm_source=agenthiveinc.com&amp;utm_medium=crosslink&amp;utm_campaign=blitz-dec2026&amp;utm_content=inline-bot-lock">
            MCP security checks aligned to OWASP MCP Top 10
          </a>{" "}
          from MCP Gatekeeper, another AgentHive Inc tool.
        </p>
        <p>
          Bot Lock does not have a custom domain yet, so this page is the listing on agenthiveinc.com. The live app is
          on our Netlify site.
        </p>
        <p style={{ marginTop: 18 }}>
          <a className="btn btn-primary" href="https://bot-lock.netlify.app/">
            Open the live Bot Lock app
          </a>
        </p>
        <p className="fine" style={{ marginTop: 12 }}>
          <a href="https://bot-lock.netlify.app/check">Free Bot Lock Check</a>
        </p>
        <p style={{ marginTop: 28 }}>
          Want this kind of control on your own agents? Book a free 30-minute Architecture &amp; Spend Triage.
        </p>
        <p>
          <a className="btn btn-outline" {...triageGoLinkProps("bot-lock-page")}>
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

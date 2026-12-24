import {
  ANTHROPIC_COUNT,
  ANTHROPIC_COURSES,
  CLAUDE_ARCHITECT,
  DATABRICKS_GENAI,
  GOOGLE_BADGES,
  GOOGLE_PROMPTING,
  GOOGLE_SKILLS_PROFILE,
  HUGGINGFACE_AGENTS,
  SEMRUSH_CERTS,
  SEMRUSH_COUNT,
  VERIFIED_CREDENTIAL_COUNT,
  type CertLink,
} from "../../shared/credentialCatalog";

function BadgeRow({ items, leadSrc, leadAlt }: { items?: CertLink[]; leadSrc?: string; leadAlt?: string }) {
  if (leadSrc) {
    return <img className="certs-ah-lead" src={leadSrc} alt={leadAlt || ""} width={120} height={120} />;
  }
  if (!items?.length) return null;
  return (
    <div className="certs-ah-badges" aria-hidden="true">
      {items.map((item) => (
        <img key={item.src} src={item.src} alt="" width={40} height={40} />
      ))}
    </div>
  );
}

function CertList({ items, summary }: { items: CertLink[]; summary: string }) {
  return (
    <details>
      <summary>{summary}</summary>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} rel="noreferrer" target="_blank">
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Public credentials with a verify or badge URL. OpenAI Academy, Cisco, AWS, SAFe, and GCP Professional stay off until a verify URL exists. */
export default function Certifications({ embedded = false }: { embedded?: boolean }) {
  const body = (
    <>
      <p className="eyebrow">AgentHive & Founder credentials</p>
      <h2>{`${VERIFIED_CREDENTIAL_COUNT} verified certifications & credentials`}</h2>
      <p className="certs-ah-lede">
        Course, skill, and professional credentials with a public verify or badge link. Personal credentials stay in
        Daniel Graham’s name. Academy course certificates stay with the AgentHive accounts that earned them.
      </p>

      <div className="certs-ah-grid">
        <article className="certs-ah-card">
          <BadgeRow items={ANTHROPIC_COURSES.slice(0, 8)} />
          <p className="certs-ah-by">{`Anthropic · ${ANTHROPIC_COUNT}`}</p>
          <h3>{CLAUDE_ARCHITECT.name}</h3>
          <p className="certs-ah-meta">{`Issued ${CLAUDE_ARCHITECT.issued} · ${CLAUDE_ARCHITECT.holder}`}</p>
          <p>
            {`Plus ${ANTHROPIC_COURSES.length} Anthropic Academy course certificates: Claude API, Model Context Protocol, Claude Code, Agent Skills, Subagents, Claude on Amazon Bedrock and Google Cloud, and more.`}
          </p>
          <CertList items={ANTHROPIC_COURSES} summary={`See the ${ANTHROPIC_COURSES.length} course certificates`} />
        </article>

        <article className="certs-ah-card">
          <BadgeRow items={GOOGLE_BADGES} />
          <p className="certs-ah-by">{`Google Cloud · ${GOOGLE_BADGES.length}`}</p>
          <h3>{`${GOOGLE_BADGES.length} skill badges`}</h3>
          <p className="certs-ah-meta">Earned November 30, 2026 · Daniel Graham</p>
          <p>
            Agent Governance and Security, Secure Enterprise AI Agents, Build Your First Agent with ADK, Manage Agent
            Memory and State, Optimize Agent Behavior, Enterprise Agents, Responsible AI, LLMs, and Generative AI.
          </p>
          <p>
            <a href={GOOGLE_SKILLS_PROFILE} rel="noreferrer" target="_blank">
              View the public Google Skills profile
            </a>
          </p>
          <CertList items={GOOGLE_BADGES} summary={`See all ${GOOGLE_BADGES.length} badges`} />
        </article>

        <article className="certs-ah-card">
          <BadgeRow items={SEMRUSH_CERTS} />
          <p className="certs-ah-by">{`Semrush Academy · ${SEMRUSH_COUNT}`}</p>
          <h3>{`${SEMRUSH_COUNT} Academy certificates`}</h3>
          <p className="certs-ah-meta">Issued November 2026 · valid through November 2027</p>
          <p>SEO Essentials, On-Page SEO and AI Search Essentials, AI Search Operating System, and six more SEO, content, and AI search certificates.</p>
          <CertList items={SEMRUSH_CERTS} summary={`See all ${SEMRUSH_COUNT} certificates`} />
        </article>

        <article className="certs-ah-card">
          <BadgeRow leadSrc={HUGGINGFACE_AGENTS.src} leadAlt="Hugging Face Agents Course Unit 1 certificate" />
          <p className="certs-ah-by">Hugging Face · 1</p>
          <h3>{HUGGINGFACE_AGENTS.name}</h3>
          <p className="certs-ah-meta">{`Issued ${HUGGINGFACE_AGENTS.issued}`}</p>
          <p>
            <a href={HUGGINGFACE_AGENTS.href} rel="noreferrer" target="_blank">
              View the certificate
            </a>
          </p>
        </article>

        <article className="certs-ah-card">
          <BadgeRow leadSrc={DATABRICKS_GENAI.src} leadAlt="Databricks Generative AI Fundamentals badge" />
          <p className="certs-ah-by">Databricks · 1</p>
          <h3>{DATABRICKS_GENAI.name}</h3>
          <p className="certs-ah-meta">{`Academy Accreditation · ${DATABRICKS_GENAI.issued}`}</p>
          <p>
            <a href={DATABRICKS_GENAI.href} rel="noreferrer" target="_blank">
              Verify this credential
            </a>
          </p>
        </article>

        <article className="certs-ah-card">
          <BadgeRow leadSrc={GOOGLE_PROMPTING.src} leadAlt="Google Prompting Essentials badge on Credly" />
          <p className="certs-ah-by">Google, through Coursera · 1</p>
          <h3>{GOOGLE_PROMPTING.name}</h3>
          <p className="certs-ah-meta">{`Issued ${GOOGLE_PROMPTING.issued} · ${GOOGLE_PROMPTING.holder}`}</p>
          <p>
            <a href={GOOGLE_PROMPTING.href} rel="noreferrer" target="_blank">
              Verify this badge on Credly
            </a>
          </p>
        </article>
      </div>
    </>
  );

  if (embedded) {
    return (
      <div className="certs-ah certs-ah--embedded" id="verified-credentials">
        {body}
      </div>
    );
  }

  return (
    <section className="section section-alt certs-ah" id="verified-credentials">
      <div className="container">{body}</div>
    </section>
  );
}

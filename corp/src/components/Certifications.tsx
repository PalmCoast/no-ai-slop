type CertLink = { name: string; href: string; src: string };

const GOOGLE_PROFILE =
  "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825";

const GOOGLE_BADGES: CertLink[] = [
  { name: 'Introduction to Generative AI', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031781', src: '/assets/certs/google-introduction-to-generative-ai.png' },
  { name: 'Introduction to Large Language Models', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031837', src: '/assets/certs/google-introduction-to-large-language-models.png' },
  { name: 'Responsible AI: Applying AI Principles with Google Cloud', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031853', src: '/assets/certs/google-responsible-ai-applying-ai-principles.png' },
  { name: 'Agent Fundamentals', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031951', src: '/assets/certs/google-agent-fundamentals.png' },
  { name: 'Enterprise Agents and Use Cases', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031971', src: '/assets/certs/google-enterprise-agents-and-use-cases.png' },
  { name: 'Secure Enterprise AI Agents', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032011', src: '/assets/certs/google-secure-enterprise-ai-agents.png' },
  { name: 'Build Your First Agent with Agent Development Kit (ADK)', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032094', src: '/assets/certs/google-build-first-agent-adk.png' },
  { name: 'Optimize Agent Behavior', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032138', src: '/assets/certs/google-optimize-agent-behavior.png' },
  { name: 'Manage Agent Memory and State', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032179', src: '/assets/certs/google-manage-agent-memory-and-state.png' },
  { name: 'Google Cloud Agent Governance and Security', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032305', src: '/assets/certs/google-agent-governance-and-security.png' },
  { name: 'Build Agent Skills with Google', href: 'https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032372', src: '/assets/certs/google-build-agent-skills-with-google.png' },
];

const ANTHROPIC_CERTS: CertLink[] = [
  { name: 'Building with the Claude API', href: 'https://verify.skilljar.com/c/dh3uuhqyxha5', src: '/assets/certs/anthropic-building-with-the-claude-api.png' },
  { name: 'Claude 101', href: 'https://verify.skilljar.com/c/f8saugjfedrt', src: '/assets/certs/anthropic-claude-101.png' },
  { name: 'Claude Platform 101', href: 'https://verify.skilljar.com/c/xsk7ap8q5vej', src: '/assets/certs/anthropic-claude-platform-101.png' },
  { name: 'Claude Code 101', href: 'https://verify.skilljar.com/c/v2zfcdhtw8fg', src: '/assets/certs/anthropic-claude-code-101.png' },
  { name: 'Claude Code in Action', href: 'https://verify.skilljar.com/c/gy9yaaj829px', src: '/assets/certs/anthropic-claude-code-in-action.png' },
  { name: 'Introduction to Model Context Protocol', href: 'https://verify.skilljar.com/c/ycfm7u7b9evi', src: '/assets/certs/anthropic-introduction-to-model-context-protocol.png' },
  { name: 'Model Context Protocol: Advanced Topics', href: 'https://verify.skilljar.com/c/9xvmydbiu9cn', src: '/assets/certs/anthropic-model-context-protocol-advanced-topics.png' },
  { name: 'Introduction to agent skills', href: 'https://verify.skilljar.com/c/pdzf6q44mf3h', src: '/assets/certs/anthropic-introduction-to-agent-skills.png' },
  { name: 'Introduction to subagents', href: 'https://verify.skilljar.com/c/qndzevvfruxa', src: '/assets/certs/anthropic-introduction-to-subagents.png' },
  { name: 'Introduction to Claude Cowork', href: 'https://verify.skilljar.com/c/t4kco8d4b3ot', src: '/assets/certs/anthropic-introduction-to-claude-cowork.png' },
  { name: 'Claude with Amazon Bedrock', href: 'https://verify.skilljar.com/c/qjxhgjshr56e', src: '/assets/certs/anthropic-claude-in-amazon-bedrock.png' },
  { name: 'Claude on Google Cloud', href: 'https://verify.skilljar.com/c/2be6pqec56xz', src: '/assets/certs/anthropic-claude-with-google-vertex.png' },
  { name: 'Deploying Claude Enterprise with Confidence', href: 'https://verify.skilljar.com/c/5e8xz6yo6zn8', src: '/assets/certs/anthropic-deploying-claude-enterprise-with-confidence.png' },
  { name: 'AI Fluency: Framework & Foundations', href: 'https://verify.skilljar.com/c/7qsj4oi9s7fw', src: '/assets/certs/anthropic-ai-fluency-framework-foundations.png' },
  { name: 'AI Capabilities and Limitations', href: 'https://verify.skilljar.com/c/8mq32qqrp54t', src: '/assets/certs/anthropic-ai-capabilities-and-limitations.png' },
  { name: 'AI Fluency for Builders', href: 'https://verify.skilljar.com/c/w8of52mw44pg', src: '/assets/certs/anthropic-ai-fluency-for-builders.png' },
  { name: 'AI Fluency for Small Businesses', href: 'https://verify.skilljar.com/c/ayh5hjoo6dh3', src: '/assets/certs/anthropic-ai-fluency-for-small-businesses.png' },
  { name: 'AI Fluency for Creative Work', href: 'https://verify.skilljar.com/c/3un3eup5spxs', src: '/assets/certs/anthropic-ai-fluency-for-creative-work.png' },
  { name: 'AI Fluency for nonprofits', href: 'https://verify.skilljar.com/c/ccrrya6htvvm', src: '/assets/certs/anthropic-ai-fluency-for-nonprofits.png' },
  { name: 'AI Fluency for educators', href: 'https://verify.skilljar.com/c/54jyrpcdneen', src: '/assets/certs/anthropic-ai-fluency-for-educators.png' },
  { name: 'AI Fluency for students', href: 'https://verify.skilljar.com/c/2cg4qx6y68i5', src: '/assets/certs/anthropic-ai-fluency-for-students.png' },
  { name: 'Teaching AI Fluency', href: 'https://verify.skilljar.com/c/ug7ge29zkwpo', src: '/assets/certs/anthropic-teaching-ai-fluency.png' },
];

const SEMRUSH_CERTS: CertLink[] = [
  { name: 'SEO Essentials with Semrush', href: 'https://static.semrush.com/academy/certificates/f60563eea0/agenthive-ai-agent_25.pdf', src: '/assets/certs/semrush-seo-essentials.png' },
  { name: 'Local SEO Essentials with Semrush', href: 'https://static.semrush.com/academy/certificates/1860ffa306/agenthive-ai-agent_25.pdf', src: '/assets/certs/semrush-local-seo-essentials.png' },
  { name: 'On-Page SEO and AI Search Essentials with Semrush', href: 'https://static.semrush.com/academy/certificates/221ffb24e5/agenthive-ai-agent_25.pdf', src: '/assets/certs/semrush-on-page-seo-essentials.png' },
  { name: 'Keyword Research Essentials with Semrush', href: 'https://static.semrush.com/academy/certificates/cafb9356c6/agenthive-ai-agent_25.pdf', src: '/assets/certs/semrush-keyword-research-essentials.png' },
  { name: 'Semrush SEO Crash Course with Brian Dean', href: 'https://static.semrush.com/academy/certificates/683042eea1/agenthive-ai-agent_2.pdf', src: '/assets/certs/semrush-cert-1.png' },
  { name: 'AI Search Operating System', href: 'https://static.semrush.com/academy/certificates/d780d7975c/agenthive-ai-agent_37.pdf', src: '/assets/certs/semrush-ai-search-os.png' },
  { name: 'Content Marketing Principles for Business', href: 'https://static.semrush.com/academy/certificates/2614ac6bf2/agenthive-ai-agent_11.pdf', src: '/assets/certs/semrush-content-marketing-principles-for-business.png' },
  { name: 'Social Media Marketing Crash Course', href: 'https://static.semrush.com/academy/certificates/e6d3cf3264/agenthive-ai-agent_13.pdf', src: '/assets/certs/semrush-social-media-marketing-crash-course.png' },
  { name: 'Getting Started with Semrush', href: 'https://static.semrush.com/academy/certificates/3779dc47cf/agenthive-ai-agent_25.pdf', src: '/assets/certs/semrush-getting-started-with-semrush.png' },
];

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

/** Public credentials on home and /consult. OpenAI Academy and SAFe stay off until a verify URL exists. */
export default function Certifications() {
  return (
    <section className="section section-alt certs-ah" id="credentials">
      <div className="container">
        <p className="eyebrow">Credentials</p>
        <h2>Certified by the platforms we work in.</h2>
        <p className="certs-ah-lede">
          Course and skill credentials, with a link to each badge or certificate. We list only what we can show.
        </p>

        <div className="certs-ah-grid">
          <article className="certs-ah-card">
            <BadgeRow items={GOOGLE_BADGES} />
            <p className="certs-ah-by">Certified by Google Cloud</p>
            <h3>11 agent and AI badges</h3>
            <p className="certs-ah-meta">Earned November 30, 2026 · Daniel Graham</p>
            <p>
              Includes the Gemini Enterprise Agent Ready set: agent fundamentals, enterprise use cases, security, ADK,
              behavior, memory, governance, and agent skills, plus introductory generative AI, LLMs, and responsible AI.
            </p>
            <p>
              <a href={GOOGLE_PROFILE} rel="noreferrer" target="_blank">
                View the public Google Skills profile
              </a>
            </p>
            <CertList items={GOOGLE_BADGES} summary="See all 11 badges" />
          </article>

          <article className="certs-ah-card">
            <BadgeRow items={ANTHROPIC_CERTS} />
            <p className="certs-ah-by">Certified by Anthropic</p>
            <h3>Claude Certified Architect – Professional</h3>
            <p className="certs-ah-meta">Issued July 2026 · Daniel Graham</p>
            <p>
              Plus 22 Claude, MCP, Claude Code, Bedrock, Google Cloud, and AI Fluency course certificates issued November
              23, 2026.
            </p>
            <CertList items={ANTHROPIC_CERTS} summary="See the course certificates" />
          </article>

          <article className="certs-ah-card">
            <BadgeRow
              leadSrc="/assets/certs/huggingface-fundamentals-of-agents-official.png"
              leadAlt="Hugging Face Agents Course Unit 1 certificate"
            />
            <p className="certs-ah-by">Certified by Hugging Face</p>
            <h3>Agents Course Unit 1: Fundamentals of Agents</h3>
            <p className="certs-ah-meta">Issued November 30, 2026</p>
            <p>
              <a href="https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/agenthiveinc/2026-11-30.png" rel="noreferrer" target="_blank">
                View the certificate
              </a>
            </p>
          </article>

          <article className="certs-ah-card">
            <BadgeRow
              leadSrc="/assets/certs/databricks-generative-ai-fundamentals.png"
              leadAlt="Databricks Generative AI Fundamentals badge"
            />
            <p className="certs-ah-by">Certified by Databricks</p>
            <h3>Generative AI Fundamentals</h3>
            <p className="certs-ah-meta">Academy Accreditation · November 2026</p>
            <p>
              <a href="https://credentials.databricks.com/7b2da560-bd89-48eb-80c1-2436050de644" rel="noreferrer" target="_blank">
                Verify this credential
              </a>
            </p>
          </article>

          <article className="certs-ah-card">
            <BadgeRow
              leadSrc="/assets/certs/coursera-google-prompting-essentials.png"
              leadAlt="Google Prompting Essentials badge on Credly"
            />
            <p className="certs-ah-by">Certified by Google, through Coursera</p>
            <h3>Google Prompting Essentials</h3>
            <p className="certs-ah-meta">Issued April 18, 2025 · Daniel Graham</p>
            <p>
              <a href="https://www.credly.com/badges/31594886-6c00-4192-9bca-adccc320c0eb" rel="noreferrer" target="_blank">
                Verify this badge on Credly
              </a>
            </p>
          </article>

          <article className="certs-ah-card">
            <BadgeRow items={SEMRUSH_CERTS} />
            <p className="certs-ah-by">Certified by Semrush</p>
            <h3>9 Academy certificates</h3>
            <p className="certs-ah-meta">Issued November 2026 · valid through November 2027</p>
            <CertList items={SEMRUSH_CERTS} summary="See all 9 certificates" />
          </article>
        </div>
      </div>
    </section>
  );
}

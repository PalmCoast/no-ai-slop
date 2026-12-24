/**
 * Public credentials with a verify or badge URL.
 * Person = issued in Daniel Graham's name. Organization = issued to AgentHive academy accounts.
 * OpenAI Academy, Cisco, AWS Skill Builder, SAFe, and GCP Professional stay off this catalog
 * until a public verify URL exists.
 */

export type CertLink = { name: string; href: string; src: string };

export const GOOGLE_SKILLS_PROFILE =
  "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825";

export const GOOGLE_BADGES: CertLink[] = [
  { name: "Introduction to Generative AI", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031781", src: "/assets/certs/google-introduction-to-generative-ai.png" },
  { name: "Introduction to Large Language Models", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031837", src: "/assets/certs/google-introduction-to-large-language-models.png" },
  { name: "Responsible AI: Applying AI Principles with Google Cloud", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031853", src: "/assets/certs/google-responsible-ai-applying-ai-principles.png" },
  { name: "Agent Fundamentals", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031951", src: "/assets/certs/google-agent-fundamentals.png" },
  { name: "Enterprise Agents and Use Cases", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30031971", src: "/assets/certs/google-enterprise-agents-and-use-cases.png" },
  { name: "Secure Enterprise AI Agents", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032011", src: "/assets/certs/google-secure-enterprise-ai-agents.png" },
  { name: "Build Your First Agent with Agent Development Kit (ADK)", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032094", src: "/assets/certs/google-build-first-agent-adk.png" },
  { name: "Optimize Agent Behavior", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032138", src: "/assets/certs/google-optimize-agent-behavior.png" },
  { name: "Manage Agent Memory and State", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032179", src: "/assets/certs/google-manage-agent-memory-and-state.png" },
  { name: "Google Cloud Agent Governance and Security", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032305", src: "/assets/certs/google-agent-governance-and-security.png" },
  { name: "Build Agent Skills with Google", href: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032372", src: "/assets/certs/google-build-agent-skills-with-google.png" },
];

export const ANTHROPIC_COURSES: CertLink[] = [
  { name: "Building with the Claude API", href: "https://verify.skilljar.com/c/dh3uuhqyxha5", src: "/assets/certs/anthropic-building-with-the-claude-api.png" },
  { name: "Claude 101", href: "https://verify.skilljar.com/c/f8saugjfedrt", src: "/assets/certs/anthropic-claude-101.png" },
  { name: "Claude Platform 101", href: "https://verify.skilljar.com/c/xsk7ap8q5vej", src: "/assets/certs/anthropic-claude-platform-101.png" },
  { name: "Claude Code 101", href: "https://verify.skilljar.com/c/v2zfcdhtw8fg", src: "/assets/certs/anthropic-claude-code-101.png" },
  { name: "Claude Code in Action", href: "https://verify.skilljar.com/c/gy9yaaj829px", src: "/assets/certs/anthropic-claude-code-in-action.png" },
  { name: "Introduction to Model Context Protocol", href: "https://verify.skilljar.com/c/ycfm7u7b9evi", src: "/assets/certs/anthropic-introduction-to-model-context-protocol.png" },
  { name: "Model Context Protocol: Advanced Topics", href: "https://verify.skilljar.com/c/9xvmydbiu9cn", src: "/assets/certs/anthropic-model-context-protocol-advanced-topics.png" },
  { name: "Introduction to agent skills", href: "https://verify.skilljar.com/c/pdzf6q44mf3h", src: "/assets/certs/anthropic-introduction-to-agent-skills.png" },
  { name: "Introduction to subagents", href: "https://verify.skilljar.com/c/qndzevvfruxa", src: "/assets/certs/anthropic-introduction-to-subagents.png" },
  { name: "Introduction to Claude Cowork", href: "https://verify.skilljar.com/c/t4kco8d4b3ot", src: "/assets/certs/anthropic-introduction-to-claude-cowork.png" },
  { name: "Claude with Amazon Bedrock", href: "https://verify.skilljar.com/c/qjxhgjshr56e", src: "/assets/certs/anthropic-claude-in-amazon-bedrock.png" },
  { name: "Claude on Google Cloud", href: "https://verify.skilljar.com/c/2be6pqec56xz", src: "/assets/certs/anthropic-claude-with-google-vertex.png" },
  { name: "Deploying Claude Enterprise with Confidence", href: "https://verify.skilljar.com/c/5e8xz6yo6zn8", src: "/assets/certs/anthropic-deploying-claude-enterprise-with-confidence.png" },
  { name: "AI Fluency: Framework & Foundations", href: "https://verify.skilljar.com/c/7qsj4oi9s7fw", src: "/assets/certs/anthropic-ai-fluency-framework-foundations.png" },
  { name: "AI Capabilities and Limitations", href: "https://verify.skilljar.com/c/8mq32qqrp54t", src: "/assets/certs/anthropic-ai-capabilities-and-limitations.png" },
  { name: "AI Fluency for Builders", href: "https://verify.skilljar.com/c/w8of52mw44pg", src: "/assets/certs/anthropic-ai-fluency-for-builders.png" },
  { name: "AI Fluency for Small Businesses", href: "https://verify.skilljar.com/c/ayh5hjoo6dh3", src: "/assets/certs/anthropic-ai-fluency-for-small-businesses.png" },
  { name: "AI Fluency for Creative Work", href: "https://verify.skilljar.com/c/3un3eup5spxs", src: "/assets/certs/anthropic-ai-fluency-for-creative-work.png" },
  { name: "AI Fluency for nonprofits", href: "https://verify.skilljar.com/c/ccrrya6htvvm", src: "/assets/certs/anthropic-ai-fluency-for-nonprofits.png" },
  { name: "AI Fluency for educators", href: "https://verify.skilljar.com/c/54jyrpcdneen", src: "/assets/certs/anthropic-ai-fluency-for-educators.png" },
  { name: "AI Fluency for students", href: "https://verify.skilljar.com/c/2cg4qx6y68i5", src: "/assets/certs/anthropic-ai-fluency-for-students.png" },
  { name: "Teaching AI Fluency", href: "https://verify.skilljar.com/c/ug7ge29zkwpo", src: "/assets/certs/anthropic-teaching-ai-fluency.png" },
];

export const SEMRUSH_CERTS: CertLink[] = [
  { name: "SEO Essentials with Semrush", href: "https://static.semrush.com/academy/certificates/f60563eea0/agenthive-ai-agent_25.pdf", src: "/assets/certs/semrush-seo-essentials.png" },
  { name: "Local SEO Essentials with Semrush", href: "https://static.semrush.com/academy/certificates/1860ffa306/agenthive-ai-agent_25.pdf", src: "/assets/certs/semrush-local-seo-essentials.png" },
  { name: "On-Page SEO and AI Search Essentials with Semrush", href: "https://static.semrush.com/academy/certificates/221ffb24e5/agenthive-ai-agent_25.pdf", src: "/assets/certs/semrush-on-page-seo-essentials.png" },
  { name: "Keyword Research Essentials with Semrush", href: "https://static.semrush.com/academy/certificates/cafb9356c6/agenthive-ai-agent_25.pdf", src: "/assets/certs/semrush-keyword-research-essentials.png" },
  { name: "Semrush SEO Crash Course with Brian Dean", href: "https://static.semrush.com/academy/certificates/683042eea1/agenthive-ai-agent_2.pdf", src: "/assets/certs/semrush-cert-1.png" },
  { name: "AI Search Operating System", href: "https://static.semrush.com/academy/certificates/d780d7975c/agenthive-ai-agent_37.pdf", src: "/assets/certs/semrush-ai-search-os.png" },
  { name: "Content Marketing Principles for Business", href: "https://static.semrush.com/academy/certificates/2614ac6bf2/agenthive-ai-agent_11.pdf", src: "/assets/certs/semrush-content-marketing-principles-for-business.png" },
  { name: "Social Media Marketing Crash Course", href: "https://static.semrush.com/academy/certificates/e6d3cf3264/agenthive-ai-agent_13.pdf", src: "/assets/certs/semrush-social-media-marketing-crash-course.png" },
  { name: "Getting Started with Semrush", href: "https://static.semrush.com/academy/certificates/3779dc47cf/agenthive-ai-agent_25.pdf", src: "/assets/certs/semrush-getting-started-with-semrush.png" },
];

export const CLAUDE_ARCHITECT = {
  name: "Claude Certified Architect – Professional",
  issued: "July 2026",
  holder: "Daniel Graham",
} as const;

export const GOOGLE_PROMPTING = {
  name: "Google Prompting Essentials",
  href: "https://www.credly.com/badges/31594886-6c00-4192-9bca-adccc320c0eb",
  src: "/assets/certs/coursera-google-prompting-essentials.png",
  issued: "April 18, 2025",
  holder: "Daniel Graham",
} as const;

export const HUGGINGFACE_AGENTS = {
  name: "Agents Course Unit 1: Fundamentals of Agents",
  href: "https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/agenthiveinc/2026-11-30.png",
  src: "/assets/certs/huggingface-fundamentals-of-agents-official.png",
  issued: "November 30, 2026",
} as const;

export const DATABRICKS_GENAI = {
  name: "Generative AI Fundamentals",
  href: "https://credentials.databricks.com/7b2da560-bd89-48eb-80c1-2436050de644",
  src: "/assets/certs/databricks-generative-ai-fundamentals.png",
  issued: "November 2026",
} as const;

export const ANTHROPIC_COUNT = 1 + ANTHROPIC_COURSES.length;
export const GOOGLE_COUNT = GOOGLE_BADGES.length + 1;
export const SEMRUSH_COUNT = SEMRUSH_CERTS.length;
export const VERIFIED_CREDENTIAL_COUNT =
  ANTHROPIC_COUNT + GOOGLE_COUNT + SEMRUSH_COUNT + 2;

export const CREDENTIAL_SUMMARY = [
  { issuer: "Anthropic", count: ANTHROPIC_COUNT, detail: "Claude Certified Architect – Professional + Academy courses" },
  { issuer: "Google Cloud", count: GOOGLE_BADGES.length, detail: "Skill badges" },
  { issuer: "Semrush", count: SEMRUSH_COUNT, detail: "Academy certificates" },
  { issuer: "Hugging Face", count: 1, detail: "Agents Course Unit 1" },
  { issuer: "Databricks", count: 1, detail: "Generative AI Fundamentals" },
  { issuer: "Coursera", count: 1, detail: "Google Prompting Essentials" },
] as const;

type EvidenceSource = {
  label: string;
  href: `/${string}` | `https://${string}`;
};

type EvidenceEntry = {
  id: string;
  title: string;
  summary: string;
  sources: readonly [EvidenceSource, ...EvidenceSource[]];
};

export type PublishedArtifact = EvidenceEntry & {
  kind: "published-artifact";
  limit: string;
};

export type IllustrativeSample = EvidenceEntry & {
  kind: "illustrative-sample";
  download: `/samples/${string}.html`;
};

export type ApprovedClientCaseStudy = EvidenceEntry & {
  kind: "client-case-study";
  publication: "client-approved";
  attribution: "named" | "anonymized";
  industry: string;
  scope: string;
  architecture: string;
  duration: string;
  baseline: string;
  intervention: string;
  outcome: string;
  measurement: string;
  limitations: string;
};

export type PublicEvidence = PublishedArtifact | IllustrativeSample | ApprovedClientCaseStudy;

// Keep unverified claims and unpublished client material out of this module.
export const PUBLIC_EVIDENCE: readonly PublicEvidence[] = [
  {
    id: "bot-lock",
    kind: "published-artifact",
    title: "Bot Lock",
    summary: "Inspect an AgentHive project with sample policies, a playbook, and source code for local agent tool controls.",
    limit: "The public project shows what was built. It does not show adoption or results in a customer environment.",
    sources: [
      { label: "Read about Bot Lock", href: "/bot-lock" },
      { label: "Browse the Bot Lock source", href: "https://github.com/PalmCoast/bot-lock" },
    ],
  },
  {
    id: "readiness",
    kind: "published-artifact",
    title: "Breach & Outage Readiness walkthrough",
    summary: "See the public walkthrough of a vendor-dependency map: what breaks when a provider goes down, what the workaround is, and who handles it.",
    limit: "This is a walkthrough of the method, not a client assessment or proof of an outage handled.",
    sources: [{ label: "See the readiness walkthrough", href: "/readiness" }],
  },
  {
    id: "spend-assessment",
    kind: "illustrative-sample",
    title: "AI Spend & Reliability Assessment",
    summary: "A worked report with a cost baseline, a like-for-like estimate, an approval decision, and a rollback and handoff plan.",
    sources: [{ label: "Read the sample assessment (HTML)", href: "/samples/ai-spend-assessment.html" }],
    download: "/samples/ai-spend-assessment.html",
  },
];

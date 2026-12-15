import { ASSESSMENT_PATH, ASSESSMENT_THANKS_PATH } from "./commercial.ts";

export { ASSESSMENT_PATH, ASSESSMENT_THANKS_PATH };
export const ASSESSMENT_ENDPOINT = "/__forms.html";
export const ASSESSMENT_FORM_NAME = "ai-spend-assessment";

export const ASSESSMENT_FIELDS = {
  name: "name",
  email: "email",
  company: "company",
  spend: "monthly_spend",
  providers: "providers[]",
  challenge: "primary_challenge",
  summary: "billing_summary",
} as const;

export const ASSESSMENT_LIMITS = { name: 100, email: 254, company: 120, summary: 600 } as const;
export const ASSESSMENT_EMAIL_PATTERN = String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`;

export const ASSESSMENT_SPEND = [
  ["under-1k", "Under $1,000"],
  ["1k-5k", "$1,000 to under $5,000"],
  ["5k-25k", "$5,000 to under $25,000"],
  ["25k-100k", "$25,000 to under $100,000"],
  ["100k-plus", "$100,000 or more"],
  ["not-sure", "Not sure yet"],
] as const;

export const ASSESSMENT_PROVIDERS = [
  ["openai", "OpenAI"],
  ["anthropic", "Anthropic"],
  ["google", "Google / Vertex AI"],
  ["aws", "AWS / Amazon Bedrock"],
  ["azure", "Microsoft Azure AI"],
  ["cursor", "Cursor"],
  ["github-copilot", "GitHub Copilot"],
  ["other", "Other"],
  ["not-sure", "None yet or not sure"],
] as const;

export const ASSESSMENT_CHALLENGES = [
  ["spend-visibility", "Understand where the money goes"],
  ["cost-spikes", "Find what is driving cost spikes"],
  ["model-cost", "Lower model costs without losing quality"],
  ["governance", "Set budgets and spend limits"],
  ["agent-reliability", "Stop runaway agents, loops, or retries"],
  ["other", "Something else / not sure yet"],
] as const;

const SOURCES = [
  "calculator", "estimator", "home-estimator", "home-hero", "home-pricing", "home-close", "consult-hero", "consult-final", "about-hero", "about-body", "buzz-research", "bill-close", "trust-privacy",
  "ah-retainer-hero", "ah-retainer-price", "ai-finops-hero", "ai-finops-close",
  "ai-spend-governance-hero", "ai-spend-governance-close", "ai-agent-reliability-hero",
  "ai-agent-reliability-close", "fractional-ai-ops-hero", "fractional-ai-ops-close",
] as const;
const CHROME_SLOTS = ["nav", "nav-menu", "footer"] as const;
const CHROME_PAGES = [
  "home", "about", "consult", "concierge", "concierge-vs-hiring", "buzz", "rankings", "build", "triage",
  "send-your-bill", "post-quantum", "readiness", "bot-lock", "sonaris", "disclosure", "assessment",
  "assessment-thanks", "ai-finops", "ai-spend-governance", "ai-agent-reliability", "fractional-ai-ops",
  "trust", "evidence", "labs",
] as const;

type AssessmentSource = (typeof SOURCES)[number] | (typeof CHROME_SLOTS)[number] | "direct";
export type AssessmentEvent = "assessment_begin" | "assessment_submit";
export type AssessmentField = (typeof ASSESSMENT_FIELDS)[keyof typeof ASSESSMENT_FIELDS];
export type AssessmentErrors = Partial<Record<AssessmentField | "bot-field", string>>;
type Validation = { ok: true; body: URLSearchParams } | { ok: false; errors: AssessmentErrors };

export function assessmentAttribution(search: string): { from: AssessmentSource; page: typeof ASSESSMENT_PATH } {
  const values = new URLSearchParams(search).getAll("from");
  const raw = values.length === 1 ? values[0] : "";
  const source = SOURCES.find((item) => item === raw);
  const chrome = CHROME_SLOTS.find((slot) => CHROME_PAGES.some((page) => `${page}-${slot}` === raw));
  return { from: source ?? chrome ?? "direct", page: ASSESSMENT_PATH };
}

function readText(data: FormData, key: string, limit: number): string | null {
  const values = data.getAll(key);
  if (values.length === 0) return "";
  const [value] = values;
  return values.length === 1 && typeof value === "string" && value.length <= limit ? value.trim() : null;
}

const EMAIL = new RegExp(`^(?:${ASSESSMENT_EMAIL_PATTERN})$`);
const SINGLE_LINE = /^[^\x00-\x1f\x7f]+$/u;
// This only catches obvious unsafe pastes. The form still asks people to redact or skip the summary.
const UNSAFE_SUMMARY = [
  /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]|<\/?[a-z][^>]*>|<!--|https?:\/\//i,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:sk[-_](?:live_|test_|proj-)?|gh[pousr]_|github_pat_|AKIA|AIza)[a-z0-9_-]{12,}\b/i,
  /\b(?:api[ _-]?key|access[ _-]?token|password|secret|account[ _-]?(?:id|number)|invoice[ _-]?(?:id|number)|org(?:anization)?[ _-]?id)\s*[:=]\s*\S/i,
];

export function validateAssessment(data: FormData): Validation {
  const { name, email, company, spend, providers, challenge, summary } = ASSESSMENT_FIELDS;
  const errors: AssessmentErrors = {};
  const honeypot = data.getAll("bot-field");
  if (honeypot.length > 1 || (honeypot.length === 1 && honeypot[0] !== "")) {
    errors["bot-field"] = "Could not send this request. Reload the page and try again.";
  }

  const fullName = readText(data, name, ASSESSMENT_LIMITS.name);
  const workEmail = readText(data, email, ASSESSMENT_LIMITS.email);
  const organization = readText(data, company, ASSESSMENT_LIMITS.company);
  const spendBand = readText(data, spend, 24);
  const providerValues = data.getAll(providers);
  const primaryChallenge = readText(data, challenge, 24);
  const billingSummary = readText(data, summary, ASSESSMENT_LIMITS.summary)?.replace(/\r\n?/g, "\n");

  if (!fullName || !SINGLE_LINE.test(fullName)) errors[name] = "Enter your name.";
  if (!workEmail || !EMAIL.test(workEmail)) errors[email] = "Enter a work email address, like name@company.com.";
  if (!organization || !SINGLE_LINE.test(organization)) errors[company] = "Enter your company name.";
  if (!ASSESSMENT_SPEND.some(([value]) => value === spendBand)) errors[spend] = "Choose a monthly spend range.";
  if (
    providerValues.length === 0 || providerValues.length > ASSESSMENT_PROVIDERS.length ||
    !providerValues.every((provider) => ASSESSMENT_PROVIDERS.some(([value]) => value === provider))
  ) {
    errors[providers] = "Choose at least one provider, or select “None yet or not sure.”";
  }
  if (!ASSESSMENT_CHALLENGES.some(([value]) => value === primaryChallenge)) errors[challenge] = "Choose a primary challenge.";
  if (billingSummary === undefined) {
    errors[summary] = `Enter at most ${ASSESSMENT_LIMITS.summary} characters of plain text, or leave this blank.`;
  } else if (UNSAFE_SUMMARY.some((pattern) => pattern.test(billingSummary))) {
    errors[summary] = "Remove links, markup, credentials, or identifiers. You can also leave this blank.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const body = new URLSearchParams([
    ["form-name", ASSESSMENT_FORM_NAME],
    ["bot-field", ""],
    [name, fullName!],
    [email, workEmail!],
    [company, organization!],
    [spend, spendBand!],
    [challenge, primaryChallenge!],
    [summary, billingSummary!],
  ]);
  for (const [provider] of ASSESSMENT_PROVIDERS) {
    if (providerValues.includes(provider)) body.append(providers, provider);
  }
  return { ok: true, body };
}

export async function postAssessment(body: URLSearchParams, signal: AbortSignal): Promise<void> {
  const response = await fetch(ASSESSMENT_ENDPOINT, {
    method: "POST",
    mode: "same-origin",
    credentials: "same-origin",
    redirect: "error",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    signal,
  });
  if (!response.ok) throw new Error("Assessment submission failed.");
}

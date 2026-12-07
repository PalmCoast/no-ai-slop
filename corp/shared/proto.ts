/**
 * Prototype-request lead capture (Daniel's spec, 2026-12-07). Pure helpers shared by the
 * /api/proto function, the scheduled follow-up and the tests. No secrets live here.
 */
export const PROTO_ALERT_TO = "daniel@agenthiveinc.com";
export const PROTO_FROM_INBOX = "hivesales@agentmail.to";
/** The only internal-looking address that may receive the fallback email (an AgentMail inbox we can read). */
export const PROTO_TEST_INBOX = "forwardhive@agentmail.to";
export const FALLBACK_AFTER_MS = 15 * 60 * 1000;
/** Never send a fallback to a lead older than this (e.g. after the mail key is first set). */
export const FALLBACK_MAX_AGE_MS = 6 * 60 * 60 * 1000;
export const ALLOWED_ORIGINS = ["https://agenthiveinc.com", "https://www.agenthiveinc.com", "https://firstdeploy.ai", "https://www.firstdeploy.ai"];
/** Deploy previews of the First Deploy site may also call the API (QA only). */
export const ALLOWED_ORIGIN_RE = /^https:\/\/[a-z0-9]+--(first-deploy-ai|dashing-cascaron-ddd950)\.netlify\.app$/;
export const FALLBACK_SUBJECT = "Your free prototype";
export const FALLBACK_TEXT =
  "Hey — saw you started requesting a prototype on FirstDeploy. Just reply with 2 sentences about what you want automated and we'll get started.";
export const FALLBACK_SIG_TEXT = [
  "",
  "Forward · First Deploy Sales",
  "hivesales@agentmail.to · +1 320-335-6186",
  "First Deploy +1 320-335-6186 · AgentHive +1 509-357-2230",
  "firstdeploy.ai · agenthiveinc.com",
].join("\n");
/** Standard Forward HTML signature (from /home/box/shared/email-sigs/forward.html); the banner rides inline as cid:sig-banner. */
export const FORWARD_SIG_HTML = '<div style="margin-top:28px;padding-top:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.45;color:#100F0D">\n  <a href="https://firstdeploy.ai" style="text-decoration:none">\n    <img src="cid:sig-banner" width="600" height="120" alt="Forward · First Deploy Sales" style="display:block;border:0;max-width:100%;height:auto">\n  </a>\n  <p style="margin:14px 0 6px">\n    <a href="https://firstdeploy.ai" style="color:#100F0D;font-weight:700;text-decoration:underline">Start the 2-minute check →</a>\n  </p>\n  <p style="margin:0;color:#444">\n    Forward · First Deploy Sales<br>\n    <a href="mailto:hivesales@agentmail.to" style="color:#444">hivesales@agentmail.to</a>\n    · <a href="tel:+13203356186" style="color:#444">+1 320-335-6186</a>\n  </p>\n  <p style="margin:8px 0 0;color:#666;font-size:12px">\n    First Deploy <a href="tel:+13203356186" style="color:#666">+1 320-335-6186</a>\n    · AgentHive <a href="tel:+15093572230" style="color:#666">+1 509-357-2230</a><br>\n    <a href="https://firstdeploy.ai" style="color:#666">firstdeploy.ai</a>\n    · <a href="https://agenthiveinc.com" style="color:#666">agenthiveinc.com</a>\n  </p>\n</div>';
export const FORWARD_BANNER_B64 = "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";

const EMAIL_RE = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[A-Za-z]{2,}$/;

export function normalizeEmail(raw: unknown): string {
  return String(raw ?? "").trim().toLowerCase().slice(0, 200);
}

export function validEmail(email: string): boolean {
  return email.length >= 6 && email.length <= 200 && EMAIL_RE.test(email) && !email.includes("..");
}

/** Our own and test addresses: never emailed by the fallback (the one designated test inbox excepted). */
export function isInternalEmail(email: string, testInbox = PROTO_TEST_INBOX): boolean {
  const e = normalizeEmail(email);
  if (e === testInbox.toLowerCase()) return false;
  const [local = "", domain = ""] = e.split("@");
  if (/\+(qa|test)\b|^(qa|test)[-_.]|[-_.](qa|test)$/.test(local)) return true;
  if (/(^|\.)(agenthiveinc\.com|firstdeploy\.ai|agentmail\.to|mail\.grokbot\.com|grokbot\.com|example\.(com|org|net)|test|invalid|localhost)$/.test(domain)) return true;
  return false;
}

export function isTestEmail(email: string, testInbox = PROTO_TEST_INBOX): boolean {
  return normalizeEmail(email) === testInbox.toLowerCase() || isInternalEmail(email, testInbox);
}

export async function leadId(email: string): Promise<string> {
  const data = new TextEncoder().encode(normalizeEmail(email));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 24);
}

export function clip(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);
}

export const TEAM_SIZES = ["Just exploring", "2–10 people", "11–50 people", "50+ people"] as const;

export function cleanSize(raw: unknown): string {
  const s = clip(raw, 40);
  return (TEAM_SIZES as readonly string[]).includes(s) ? s : "";
}

/** Optional company site: accept "acme.com" or a full URL; return an https URL or "". */
export function cleanUrl(raw: unknown): string {
  const s = clip(raw, 300);
  if (!s) return "";
  const withScheme = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const u = new URL(withScheme);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) return "";
    return u.toString().slice(0, 300);
  } catch {
    return "";
  }
}

export type FallbackDecision = "send" | "wait" | "skip-done" | "skip-internal" | "skip-expired" | "skip-sent";

export type ProtoLead = {
  email: string;
  site: string;
  from: string;
  page: string;
  utm: Record<string, string>;
  distinct_id: string;
  hero_at: string;
  scope?: { what: string; url: string; size: string; at: string };
  booked_at?: string;
  test: boolean;
  alert_sent_at?: string;
  alert_status?: string;
  fallback_sent_at?: string;
  fallback_status?: string;
  country?: string | null;
};

export function fallbackDecision(lead: ProtoLead, now: number, testInbox = PROTO_TEST_INBOX): FallbackDecision {
  if (lead.scope) return "skip-done";
  if (lead.fallback_sent_at) return "skip-sent";
  if (isInternalEmail(lead.email, testInbox)) return "skip-internal";
  const age = now - Date.parse(lead.hero_at);
  if (!(age >= 0)) return "wait";
  if (age >= FALLBACK_MAX_AGE_MS) return "skip-expired";
  return age >= FALLBACK_AFTER_MS ? "send" : "wait";
}

export function fallbackHtml(): string {
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#100F0D"><p>${FALLBACK_TEXT}</p></div>${FORWARD_SIG_HTML}`;
}

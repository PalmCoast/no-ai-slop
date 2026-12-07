import { FALLBACK_SIG_TEXT, FALLBACK_SUBJECT, FALLBACK_TEXT, FORWARD_BANNER_B64, PROTO_ALERT_TO, PROTO_FROM_INBOX, fallbackHtml } from "../../shared/proto.ts";

declare const Netlify: { env: { get(name: string): string | undefined } } | undefined;

function mailKey(): string {
  try {
    return (typeof Netlify !== "undefined" && Netlify?.env.get("AGENTMAIL_API_KEY")) || process.env.AGENTMAIL_API_KEY || "";
  } catch {
    return process.env.AGENTMAIL_API_KEY || "";
  }
}

export const mailConfigured = (): boolean => !!mailKey();

type Attachment = { filename: string; content_type: string; content_disposition: "inline"; content_id: string; content: string };
type Outgoing = { to: string[]; subject: string; text: string; html?: string; attachments?: Attachment[] };

/** Sends from hivesales@agentmail.to through the AgentMail REST API. Returns a short status string; never throws. */
export async function sendMail(msg: Outgoing, fetchImpl: typeof fetch = fetch): Promise<{ ok: boolean; status: string }> {
  const key = mailKey();
  if (!key) return { ok: false, status: "no-mail-key" };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetchImpl(`https://api.agentmail.to/v0/inboxes/${encodeURIComponent(PROTO_FROM_INBOX)}/messages/send`, {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify(msg),
      signal: ctrl.signal,
    });
    return res.ok ? { ok: true, status: "sent" } : { ok: false, status: `http-${res.status}` };
  } catch (e) {
    return { ok: false, status: e instanceof Error && e.name === "AbortError" ? "timeout" : "error" };
  } finally {
    clearTimeout(timer);
  }
}

export function sendFallback(to: string, fetchImpl: typeof fetch = fetch) {
  return sendMail(
    {
      to: [to],
      subject: FALLBACK_SUBJECT,
      text: `${FALLBACK_TEXT}\n${FALLBACK_SIG_TEXT}`,
      html: fallbackHtml(),
      attachments: [{ filename: "forward-banner.png", content_type: "image/png", content_disposition: "inline", content_id: "sig-banner", content: FORWARD_BANNER_B64 }],
    },
    fetchImpl,
  );
}

export function sendAlert(opts: { email: string; site: string; from: string; page: string; test: boolean; at: string }, fetchImpl: typeof fetch = fetch) {
  const tag = opts.test ? "[QA TEST] " : "";
  return sendMail(
    {
      to: [PROTO_ALERT_TO],
      subject: `${tag}New prototype request: ${opts.email}`,
      text: [
        `${tag}Someone asked for a free prototype.`,
        `Email: ${opts.email}`,
        `Site: ${opts.site}`,
        `Page: ${opts.page}`,
        `From: ${opts.from}`,
        `Time: ${opts.at}`,
        "",
        "They have not filled in step 1 yet. If they have not by 15 minutes, one plain follow-up goes out automatically.",
      ].join("\n"),
    },
    fetchImpl,
  );
}

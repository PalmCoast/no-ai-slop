import { useEffect, useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "../../shared/brand";

export const INVESTOR_FORM_NAME = "investor-partner-request";
export const INVESTOR_SECTION_ID = "investors";
export const INVESTOR_CONFIRMATION =
  "Request received — Daniel reviews every request personally and will reach out if approved to discuss";
export const INVESTOR_EMAIL_SUBJECT = "Investor / Partner Access Request";

const INQUIRY_TYPES = [
  { value: "pre-seed-investor", label: "Pre-Seed Investor" },
  { value: "strategic-partner", label: "Strategic or Referral Partner" },
] as const;

export default function InvestorPartnerRequest() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    if (window.location.hash !== `#${INVESTOR_SECTION_ID}`) return;
    document.getElementById(INVESTOR_SECTION_ID)?.scrollIntoView();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("sending");
    const body = new URLSearchParams();
    for (const [key, value] of new FormData(form).entries()) {
      if (typeof value === "string") body.append(key, value);
    }
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="sh-section sh-light sh-investors" id={INVESTOR_SECTION_ID} aria-labelledby="sh-investors-title">
      <div className="container sh-split">
        <div>
          <p className="sh-label">By request</p>
          <h2 id="sh-investors-title">Investors &amp; Strategic Partners</h2>
        </div>
        <div className="sh-investors-copy">
          <p>
            AgentHive Inc. and First Deploy AI in Palm Coast, FL are open to select pre-seed investors and
            strategic partners, by request only.
          </p>
          <p>
            Investor and strategic partner discussions, and the one-page overview, are shared only after founder
            approval. Request access — shared only after approval to discuss.
          </p>

          {status === "sent" ? (
            <p className="sh-investors-ok" role="status">
              {INVESTOR_CONFIRMATION}
            </p>
          ) : (
            <form
              className="sh-investors-form"
              name={INVESTOR_FORM_NAME}
              method="POST"
              action="/__forms.html"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={onSubmit}
            >
              <input type="hidden" name="form-name" value={INVESTOR_FORM_NAME} />
              <p hidden>
                <label>
                  Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <label>
                Full Name
                <input type="text" name="name" required autoComplete="name" maxLength={120} />
              </label>
              <label>
                Email
                <input type="email" name="email" required autoComplete="email" maxLength={254} />
              </label>
              <label>
                Firm / Company &amp; Role
                <input type="text" name="firm_role" required autoComplete="organization" maxLength={160} />
              </label>
              <label>
                Inquiry Type
                <select name="inquiry_type" required defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  {INQUIRY_TYPES.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Brief Note <span>(optional)</span>
                <textarea name="note" rows={4} maxLength={800} />
              </label>
              <button type="submit" className="sh-investors-submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending request…" : "Request access"}
              </button>
              {status === "error" ? (
                <p className="sh-investors-err" role="alert">
                  That request did not send. Email {CONTACT_EMAIL} with subject {INVESTOR_EMAIL_SUBJECT}.
                </p>
              ) : null}
            </form>
          )}

          <p className="sh-investors-fallback">
            Or email <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(INVESTOR_EMAIL_SUBJECT)}`}>{CONTACT_EMAIL}</a>{" "}
            with subject <code>{INVESTOR_EMAIL_SUBJECT}</code>.
          </p>
        </div>
      </div>
    </section>
  );
}

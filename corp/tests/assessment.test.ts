import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ASSESSMENT_CHALLENGES,
  ASSESSMENT_ENDPOINT,
  ASSESSMENT_FIELDS,
  ASSESSMENT_FORM_NAME,
  ASSESSMENT_LIMITS,
  ASSESSMENT_PROVIDERS,
  ASSESSMENT_SPEND,
  ASSESSMENT_THANKS_PATH,
  assessmentAttribution,
  postAssessment,
  validateAssessment,
} from "../shared/assessment";
import Assessment from "../src/pages/Assessment";
import AssessmentThanks from "../src/pages/AssessmentThanks";

const FIELD = ASSESSMENT_FIELDS;

function validInput() {
  const form = new FormData();
  form.set("form-name", "untrusted-form");
  form.set("bot-field", "");
  form.set(FIELD.name, "  Éva Zhang  ");
  form.set(FIELD.email, " eva+ai@example.com ");
  form.set(FIELD.company, "North Shore & Co.");
  form.set(FIELD.spend, "5k-25k");
  form.append(FIELD.providers, "anthropic");
  form.append(FIELD.providers, "openai");
  form.set(FIELD.challenge, "cost-spikes");
  form.set(FIELD.summary, "  OpenAI about $6k + tax.\r\nAnthropic about $2k.  ");
  return form;
}

describe("assessment submission validation", () => {
  it("encodes only registered fields, normalizes plain text and deduplicates providers", () => {
    const form = validInput();
    form.append(FIELD.providers, "openai");
    form.set("extra", "ignored");
    const result = validateAssessment(form);
    expect(result.ok).toBe(true);
    if (!result.ok) throw new Error("expected valid assessment");
    expect([...result.body]).toEqual([
      ["form-name", ASSESSMENT_FORM_NAME],
      ["bot-field", ""],
      [FIELD.name, "Éva Zhang"],
      [FIELD.email, "eva+ai@example.com"],
      [FIELD.company, "North Shore & Co."],
      [FIELD.spend, "5k-25k"],
      [FIELD.challenge, "cost-spikes"],
      [FIELD.summary, "OpenAI about $6k + tax.\nAnthropic about $2k."],
      [FIELD.providers, "openai"],
      [FIELD.providers, "anthropic"],
    ]);
  });

  it("accepts a blank summary and unknown spend/provider when those options are selected", () => {
    const form = validInput();
    form.delete(FIELD.summary);
    form.set(FIELD.spend, "not-sure");
    form.set(FIELD.providers, "not-sure");
    form.set(FIELD.challenge, "other");
    expect(validateAssessment(form)).toMatchObject({ ok: true });
  });

  it("reports all missing required values", () => {
    const result = validateAssessment(new FormData());
    expect(result.ok).toBe(false);
    if (result.ok) throw new Error("expected invalid assessment");
    expect(Object.keys(result.errors).sort()).toEqual([
      FIELD.name, FIELD.email, FIELD.company, FIELD.spend, FIELD.providers, FIELD.challenge,
    ].sort());
  });

  it.each([
    [FIELD.name, "   "],
    [FIELD.name, "x".repeat(ASSESSMENT_LIMITS.name + 1)],
    [FIELD.email, "eva@example"],
    [FIELD.email, `${"a".repeat(ASSESSMENT_LIMITS.email)}@example.com`],
    [FIELD.company, "first line\nsecond line"],
    [FIELD.company, "x".repeat(ASSESSMENT_LIMITS.company + 1)],
    [FIELD.spend, "1000001.23"],
    [FIELD.providers, "someone@example.com"],
    [FIELD.challenge, "Unrecognized challenge"],
    [FIELD.summary, "x".repeat(ASSESSMENT_LIMITS.summary + 1)],
    [FIELD.summary, "<p>Export</p>"],
    [FIELD.summary, "Invoice ID: example-456"],
    [FIELD.summary, "Password = do-not-share"],
    [FIELD.summary, "sk-test_key-example-1234"],
    [FIELD.summary, "See https://example.com/invoice"],
    ["bot-field", " "],
  ])("rejects invalid %s", (key, value) => {
    const form = validInput();
    form.set(key, value);
    expect(validateAssessment(form)).toMatchObject({ ok: false, errors: { [key]: expect.any(String) } });
  });

  it("rejects repeated scalar entries and a File in a text field", () => {
    const form = validInput();
    form.append(FIELD.email, "different@example.com");
    form.set(FIELD.summary, new File(["not text input"], "receipt.txt", { type: "text/plain" }));
    expect(validateAssessment(form)).toMatchObject({
      ok: false,
      errors: { [FIELD.email]: expect.any(String), [FIELD.summary]: expect.any(String) },
    });
  });
});

describe("assessment static form contract", () => {
  const page = renderToStaticMarkup(createElement(Assessment));
  const skeletons = readFileSync(new URL("../public/__forms.html", import.meta.url), "utf8");
  const formFields = (markup: string) =>
    [...markup.matchAll(/<(?:input|select|textarea)\b[^>]*\bname="([^"]+)"/g)].map(([, name]) => name).sort();

  it("registers exactly one schema and preserves the existing bill forms", () => {
    for (const name of ["ai-bill", "ai-bill-test", ASSESSMENT_FORM_NAME]) {
      expect(skeletons.split(`<form name="${name}"`)).toHaveLength(2);
    }
    const skeleton = skeletons.match(new RegExp(`<form name="${ASSESSMENT_FORM_NAME}"[\\s\\S]*?</form>`))?.[0] ?? "";
    expect(skeleton).toContain('data-netlify="true" netlify-honeypot="bot-field"');
    expect(skeleton).toContain(`name="form-name" value="${ASSESSMENT_FORM_NAME}"`);
    const fields = ["form-name", "bot-field", ...Object.values(FIELD)].sort();
    expect(formFields(skeleton)).toEqual(fields);
    expect(formFields(page)).toEqual(fields);
    expect(page).not.toContain("data-netlify");
    expect(skeleton).not.toContain('type="file"');
    expect(page).not.toContain('type="file"');
  });

  it("renders a usable native POST with labels, constraints, guidance, and a thank-you destination", () => {
    expect(page).toContain(`name="${ASSESSMENT_FORM_NAME}" method="POST" action="${ASSESSMENT_THANKS_PATH}"`);
    expect(page).toContain(`name="form-name" value="${ASSESSMENT_FORM_NAME}"`);
    expect(page).toMatch(/<p hidden=""><label>[^<]+<input name="bot-field" tabindex="-1" autoComplete="off"/);
    expect(page).not.toContain("novalidate");
    for (const name of Object.values(FIELD)) {
      const tag = page.match(/<(?:input|select|textarea)\b[^>]+>/g)?.find((item) => item.includes(`name="${name}"`));
      expect(tag).toBeDefined();
      const [, id] = tag?.match(/id="([^"]+)"/) ?? [];
      expect(page).toContain(`<label for="${id}">`);
      expect(tag?.includes('required=""')).toBe(name !== FIELD.summary);
    }
    expect(page).toMatch(/name="email"[^>]+type="email"[^>]+maxLength="254"/);
    expect(page).toMatch(/name="providers\[\]"[^>]+multiple=""/);
    expect(page).toMatch(/name="billing_summary"[^>]+aria-describedby="assessment-summary-hint"[^>]+maxLength="600"/);
    expect(page).toContain('href="/trust#privacy"');
    expect(page).toContain('role="status"');
    for (const [value] of [...ASSESSMENT_SPEND, ...ASSESSMENT_PROVIDERS, ...ASSESSMENT_CHALLENGES]) {
      expect(page).toContain(`<option value="${value}"`);
    }
    const thanks = renderToStaticMarkup(createElement(AssessmentThanks));
    expect(thanks).toContain("<h1>Thanks for requesting an assessment</h1>");
    expect(thanks).not.toContain("<form");
  });
});

describe("assessment transport and attribution", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("POSTs an encoded body only to the same-origin static endpoint", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response("", { status: 200 }));
    vi.stubGlobal("fetch", fetch);
    const result = validateAssessment(validInput());
    if (!result.ok) throw new Error("expected valid assessment");
    const signal = new AbortController().signal;
    await postAssessment(result.body, signal);
    expect(fetch).toHaveBeenCalledExactlyOnceWith(ASSESSMENT_ENDPOINT, {
      method: "POST",
      mode: "same-origin",
      credentials: "same-origin",
      redirect: "error",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: result.body.toString(),
      signal,
    });
    expect(result.body.toString()).toContain("email=eva%2Bai%40example.com");
    expect(result.body.toString()).toContain("providers%5B%5D=openai&providers%5B%5D=anthropic");
  });

  it("propagates rejected fetches and does not treat non-2xx as success", async () => {
    const fetch = vi.fn()
      .mockResolvedValueOnce(new Response("", { status: 503 }))
      .mockRejectedValueOnce(new Error("network error"));
    vi.stubGlobal("fetch", fetch);
    const signal = new AbortController().signal;
    await expect(postAssessment(new URLSearchParams(), signal)).rejects.toThrow("Assessment submission failed.");
    await expect(postAssessment(new URLSearchParams(), signal)).rejects.toThrow("network error");
  });

  it("uses only a controlled source slot and fixed page, dropping all other query data", () => {
    expect(assessmentAttribution("?from=calculator&email=eva@example.com&utms=customer-name"))
      .toEqual({ from: "calculator", page: "/assessment" });
    expect(assessmentAttribution("?from=ai-finops-hero").from).toBe("ai-finops-hero");
    expect(assessmentAttribution("?from=ah-retainer-price").from).toBe("ah-retainer-price");
    expect(assessmentAttribution("?from=consult-nav-menu").from).toBe("nav-menu");
    for (const query of ["", "?from=personal-name-nav", "?from=calculator&from=home", "?from=eva%40example.com"]) {
      expect(assessmentAttribution(query)).toEqual({ from: "direct", page: "/assessment" });
    }
  });
});

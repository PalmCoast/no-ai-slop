import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "../src/entry-server";
import {
  INVESTOR_CONFIRMATION,
  INVESTOR_EMAIL_SUBJECT,
  INVESTOR_FORM_NAME,
} from "../src/components/InvestorPartnerRequest";

const root = join(__dirname, "..");
const read = (p: string) => readFileSync(join(root, p), "utf8");

describe("Investors & Strategic Partners request section", () => {
  it("places a request-only section on the homepage above the footer", () => {
    const home = render("/");
    const [main, footer] = home.split("<footer");
    expect(main).toContain('id="investors"');
    expect(main).toContain("Investors &amp; Strategic Partners");
    expect(main).toContain("by request only");
    expect(main).toContain("shared only after founder approval");
    expect(main).toContain("Request access — shared only after approval to discuss");
    expect(main).toContain("First Deploy AI");
    expect(main).toContain("Palm Coast, FL");
    expect(footer).toContain('href="/#investors"');
    expect(footer).toContain("Investors &amp; Partners (By Request)");
    expect(home.indexOf('id="investors"')).toBeLessThan(home.indexOf("<footer"));
  });

  it("declares a Netlify form with the required intake fields and honeypot", () => {
    const forms = read("public/__forms.html");
    expect(forms).toMatch(/<form name="investor-partner-request" method="POST" data-netlify="true" netlify-honeypot="bot-field"/);
    for (const field of ["name", "email", "firm_role", "inquiry_type", "note", "bot-field"]) {
      expect(forms).toContain(`name="${field}"`);
    }
    const src = read("src/components/InvestorPartnerRequest.tsx");
    expect(src).toContain(`name={INVESTOR_FORM_NAME}`);
    expect(src).toContain('method="POST"');
    expect(src).toContain('data-netlify="true"');
    expect(src).toContain('netlify-honeypot="bot-field"');
    expect(src).toContain('name="name" required');
    expect(src).toContain('name="email" required');
    expect(src).toContain('name="firm_role" required');
    expect(src).toContain("Pre-Seed Investor");
    expect(src).toContain("Strategic or Referral Partner");
    expect(src).toContain(INVESTOR_CONFIRMATION);
    expect(src).toContain(INVESTOR_EMAIL_SUBJECT);
    expect(src).toContain('fetch("/__forms.html"');
    expect(INVESTOR_FORM_NAME).toBe("investor-partner-request");
  });

  it("keeps the public copy high-level, with no financials, SAFE terms, or overview file", () => {
    const home = render("/");
    const section = home.slice(home.indexOf('id="investors"'), home.indexOf("<footer"));
    expect(section).not.toMatch(/SAFE|salary|valuation|cap table|term sheet|\$\d|pdf|overview\.pdf/i);
    expect(section).not.toMatch(/guarantee|free trial|competitor/i);
    expect(read("src/pages/home.css")).not.toMatch(/orange|amber|rust|#c4922a|#f97316|#ea580c|#b45309/i);
  });
});

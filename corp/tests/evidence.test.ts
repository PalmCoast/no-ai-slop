import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL } from "../shared/brand";
import { PUBLIC_EVIDENCE } from "../shared/evidence";
import Evidence from "../src/pages/Evidence";
import Trust from "../src/pages/Trust";

describe("enterprise trust and evidence", () => {
  it("renders a stable intake anchor and uses the published security contact", () => {
    const trust = renderToStaticMarkup(createElement(Trust));
    const securityTxt = readFileSync(new URL("../public/.well-known/security.txt", import.meta.url), "utf8");

    expect(trust).toContain('id="privacy" aria-labelledby="privacy-title"');
    expect(trust).toContain('href="/send-your-bill#redact"');
    expect(trust).toContain("does not itself enforce deletion");
    expect(trust).toContain("Anything that changes production waits for your approval.");
    expect(trust).toContain("which cost, quality, or reliability signals trigger rollback");
    expect(trust).toContain('href="/.well-known/security.txt"');
    expect(trust).toContain(`href="mailto:${CONTACT_EMAIL}"`);
    expect(securityTxt).toContain(`Contact: mailto:${CONTACT_EMAIL}`);
  });

  it("separates published work, illustrative samples and approved case studies in public markup", () => {
    const evidence = renderToStaticMarkup(createElement(Evidence));

    expect(evidence).toContain("Public artifact");
    expect(evidence).toContain("Synthetic data");
    expect(evidence).toContain("Not a client result or a savings promise.");
    expect(evidence).not.toMatch(/earthmover|evidence-draft|case studies coming soon/i);
    expect(evidence.includes('id="client-case-studies"')).toBe(
      PUBLIC_EVIDENCE.some((entry) => entry.kind === "client-case-study"),
    );

    expect(new Set(PUBLIC_EVIDENCE.map((entry) => entry.id)).size).toBe(PUBLIC_EVIDENCE.length);
    for (const entry of PUBLIC_EVIDENCE) {
      expect(entry.sources.length).toBeGreaterThan(0);
      for (const source of entry.sources) {
        expect(source.href).toMatch(/^(?:\/[a-z]|https:\/\/)/);
        expect(evidence).toContain(`href="${source.href}"`);
      }
      if (entry.kind === "client-case-study") {
        expect(entry.publication).toBe("client-approved");
        for (const value of [entry.scope, entry.baseline, entry.intervention, entry.outcome, entry.measurement, entry.limitations]) {
          expect(value.trim()).not.toBe("");
        }
      }
    }
  });

  it("links to a downloadable standalone sample with synthetic numbers and a handoff", () => {
    const evidence = renderToStaticMarkup(createElement(Evidence));
    const samples = PUBLIC_EVIDENCE.filter((entry) => entry.kind === "illustrative-sample");
    expect(samples.length).toBeGreaterThan(0);
    for (const sample of samples) {
      expect(evidence).toContain(`href="${sample.download}" download=""`);
      const html = readFileSync(new URL(`../public${sample.download}`, import.meta.url), "utf8");

      expect(html).toMatch(/<html lang="en">/);
      expect(html).toContain("All data is synthetic");
      expect(html).toContain("not a measured reduction");
      expect(html).toContain("<caption>");
      expect(html).toContain('scope="row"');
      expect(html).toContain("Validation and approval");
      expect(html).toContain("Rollback and handoff");
      expect(html).not.toMatch(/<script\b|<form\b|evidence-draft|earthmover/i);
    }
  });
});

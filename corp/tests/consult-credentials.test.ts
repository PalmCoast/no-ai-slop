import { describe, expect, it } from "vitest";
import { DANIEL_BIO } from "../shared/author";
import { VERIFIED_CREDENTIAL_COUNT } from "../shared/credentialCatalog";
import { render } from "../src/entry-server";

describe("consult founder box and verified credentials", () => {
  it("rewrites the founder bio and lists the verified credential catalog on /consult", () => {
    const consult = render("/consult");

    expect(DANIEL_BIO).toContain("Founder of AgentHive Inc");
    expect(DANIEL_BIO).toContain("20+ years of enterprise IT, telecom, and production AI delivery");
    expect(DANIEL_BIO).not.toMatch(/AgentHive reports that he has/);
    expect(consult).toContain(DANIEL_BIO);
    expect(consult).toContain("+1 320-335-6186");
    expect(consult).not.toContain("Verify: Google Cloud Agent Governance and Security skill badge");
    expect(consult).toContain(`${VERIFIED_CREDENTIAL_COUNT} verified certifications &amp; credentials`);
    expect(consult).toContain("Claude Certified Architect – Professional");
    expect(consult).toContain("https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825");
    expect(consult).toContain("https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/agenthiveinc/2026-11-30.png");
    expect(consult).toContain("See all 9 certificates");
    expect(consult).toContain("Who does the work");
    expect(consult).toContain("Coursera");
    expect(consult).toContain('href="/go/sprint?from=consult-hero"');
    expect(consult).toContain('href="/go/sprint?from=consult-pricing"');
    expect(consult).toContain('data-ph-cta="triage"');
    expect(consult).not.toMatch(/OpenAI Academy|Cisco Networking|SAFe 5\.1|GCP Professional|AWS Skill Builder/i);
  });

  it("keeps the cleaned founder card on shared routes", () => {
    for (const path of ["/about", "/concierge", "/concierge/vs-hiring"]) {
      const html = render(path);
      expect(html, path).toContain(DANIEL_BIO);
      expect(html, path).toContain(`${VERIFIED_CREDENTIAL_COUNT} verified credentials`);
      expect(html, path).not.toContain("Verify: Google Cloud Agent Governance and Security skill badge");
    }
  });
});

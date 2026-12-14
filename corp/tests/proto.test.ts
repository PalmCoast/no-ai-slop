import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  FALLBACK_TEXT,
  PROTO_TEST_INBOX,
  cleanSize,
  cleanUrl,
  fallbackDecision,
  fallbackHtml,
  isInternalEmail,
  leadId,
  validEmail,
  type ProtoLead,
} from "../shared/proto";
import { sendFallback } from "../netlify/lib/proto-mail";

const root = join(__dirname, "..");
const read = (p: string) => readFileSync(join(root, p), "utf8");
const lead = (over: Partial<ProtoLead> = {}): ProtoLead => ({
  email: "owner@acme-trucking.com",
  site: "agenthiveinc.com",
  from: "hero-primary",
  page: "/",
  utm: {},
  distinct_id: "d1",
  hero_at: "2026-12-07T15:00:00.000Z",
  test: false,
  ...over,
});
const at = (min: number) => Date.parse("2026-12-07T15:00:00.000Z") + min * 60_000;

describe("prototype lead capture", () => {
  it("validates email and cleans optional fields", () => {
    expect(validEmail("owner@acme.com")).toBe(true);
    for (const bad of ["", "a@b", "a b@c.com", "a@@c.com", "a@c..com"]) expect(validEmail(bad)).toBe(false);
    expect(cleanUrl("acme.com")).toBe("https://acme.com/");
    expect(cleanUrl("javascript:alert(1)")).toBe("");
    expect(cleanSize("2–10 people")).toBe("2–10 people");
    expect(cleanSize("bogus")).toBe("");
  });
  it("hashes the lead id from the lowercased email", async () => {
    expect(await leadId("A@B.com ")).toBe(await leadId("a@b.com"));
  });
  it("treats our own and test addresses as internal, except the designated test inbox", () => {
    for (const e of ["danielgraham+qa-1207@mail.grokbot.com", "x@agenthiveinc.com", "x@agentmail.to", "qa@example.com", "me+test@gmail.com"]) expect(isInternalEmail(e)).toBe(true);
    expect(isInternalEmail(PROTO_TEST_INBOX)).toBe(false);
    expect(isInternalEmail("owner@acme-trucking.com")).toBe(false);
  });
  it("sends the fallback once, 15 minutes after the hero submit, only when step 1 is not done", () => {
    expect(fallbackDecision(lead(), at(14))).toBe("wait");
    expect(fallbackDecision(lead(), at(15))).toBe("send");
    expect(fallbackDecision(lead({ scope: { what: "x", url: "", size: "", at: "t" } }), at(20))).toBe("skip-done");
    expect(fallbackDecision(lead({ fallback_sent_at: "t" }), at(20))).toBe("skip-sent");
    expect(fallbackDecision(lead({ email: "q+qa-1@mail.grokbot.com" }), at(20))).toBe("skip-internal");
    expect(fallbackDecision(lead({ email: PROTO_TEST_INBOX }), at(16))).toBe("send");
    expect(fallbackDecision(lead(), at(60 * 7))).toBe("skip-expired");
  });
  it("builds the exact fallback email with the Forward signature and inline banner", async () => {
    expect(FALLBACK_TEXT).toBe("Hey — saw you started requesting a prototype on FirstDeploy. Just reply with 2 sentences about what you want automated and we'll get started.");
    expect(fallbackHtml()).toContain("cid:sig-banner");
    expect(fallbackHtml()).toContain("Forward · First Deploy Sales");
    vi.stubEnv("AGENTMAIL_API_KEY", "test-key");
    const calls: { url: string; body: any }[] = [];
    const fake = (async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)) });
      return new Response("{}", { status: 200 });
    }) as unknown as typeof fetch;
    const res = await sendFallback("owner@acme-trucking.com", fake);
    expect(res.ok).toBe(true);
    expect(calls[0].url).toContain("/inboxes/hivesales%40agentmail.to/messages/send");
    expect(calls[0].body.to).toEqual(["owner@acme-trucking.com"]);
    expect(calls[0].body.attachments[0]).toMatchObject({ content_id: "sig-banner", content_disposition: "inline" });
    vi.unstubAllEnvs();
  });
  it("keeps the existing prototype intake available from /triage without featuring it on the homepage", () => {
    const home = read("src/pages/Home.tsx");
    expect(home).not.toContain("data-proto-hero");
    expect(read("src/pages/Triage.tsx")).toContain('id="proto-triage"');
    const js = read("public/assets/proto.js");
    for (const ev of ["hero_email_captured", "triage_scope_submitted", "triage_call_booked", "calendly.event_scheduled", "Lock In My Free Build"]) expect(js).toContain(ev);
    expect(js).toContain('source: "client"');
    expect(read("netlify.toml")).toMatch(/from = "\/triage"\n  to = "\/triage\/index.html"\n  status = 200/);
    expect(read("netlify/functions/proto-followup.ts")).toContain('schedule: "* * * * *"');
  });
});

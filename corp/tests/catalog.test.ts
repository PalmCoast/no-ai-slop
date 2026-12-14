import { describe, expect, it } from "vitest";
import { HIVE_SITES, cardHref } from "../shared/portfolio";
import { GO_LINKS } from "../shared/go-links";
import { HIVE_BOTS } from "../shared/bots";
import { BUZZ_SEED, scrubBuzzEdition, type BuzzEdition } from "../shared/buzz-seed";
import { CONSULT_STRIPE_RATES } from "../shared/consult";
import { BOOK_HREF } from "../shared/brand";
import { CONCIERGE_PRICE, CONCIERGE_STRIPE_URL } from "../shared/concierge";

describe("portfolio catalog", () => {
  it("has unique slugs and https urls", () => {
    const slugs = HIVE_SITES.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const site of HIVE_SITES) {
      expect(site.url.startsWith("https://")).toBe(true);
    }
  });

  it("lists every hive-map commercial site plus verified Netlify apps", () => {
    const urls = HIVE_SITES.map((s) => s.url);
    expect(urls).toContain("https://firstdeploy.ai/");
    expect(HIVE_SITES.find((s) => s.slug === "first-deploy")?.price).toBe("a free 30-minute Architecture & Spend Triage, then a $2,500 sprint delivered in 5 business days, then a $3,500/mo retainer");
    expect(HIVE_SITES.find((s) => s.slug === "first-deploy")?.name).toBe("First Deploy AI");
    expect(urls).toContain("https://flick.firstdeploy.ai/");
    // writehive.netlify.app was taken down (404 since 2026-12-08), so it is no longer listed.
    expect(urls).not.toContain("https://writehive.netlify.app/");
    expect(urls).toContain("https://bot-lock.netlify.app/");
    expect(urls).toContain("https://hivebriefcase.netlify.app/");
    expect(urls).toContain("https://stateside-jobs.netlify.app/");
    expect(HIVE_SITES.filter((s) => s.host === "netlify").length).toBeGreaterThanOrEqual(9);
  });

  it("sends Bot Lock and Sonaris portfolio cards to on-site pages, not the Netlify subdomains", () => {
    const botLock = HIVE_SITES.find((s) => s.slug === "bot-lock");
    const sonaris = HIVE_SITES.find((s) => s.slug === "sonaris");
    const flick = HIVE_SITES.find((s) => s.slug === "flick");
    expect(cardHref(botLock!)).toBe("/bot-lock");
    expect(cardHref(sonaris!)).toBe("/sonaris");
    expect(cardHref(flick!)).toBe("https://flick.firstdeploy.ai/");
  });

  it("does not link the retired trade sites", () => {
    const text = JSON.stringify(HIVE_SITES) + JSON.stringify(GO_LINKS);
    for (const host of ["send-tonight", "check.firstdeploy.ai", "desk-check-fd", "firstdeploy-noshows", "firstdeploy-quotes", "firstdeploy-quiz", "jobproof", "askyard", "marquee.firstdeploy.ai", "netyard", "hillmirror"]) {
      expect(text.toLowerCase()).not.toContain(host);
    }
  });

  it("does not include known-dead guessed hostnames", () => {
    const urls = HIVE_SITES.map((s) => s.url).join(" ");
    expect(urls).not.toContain("clawlock-security.netlify.app");
    expect(urls).not.toContain("agenthiveinc-hivebriefcase.netlify.app");
    expect(urls).not.toContain("commandcrm.netlify.app");
    expect(urls).not.toContain("mcp-rust-three.vercel.app");
    expect(urls).not.toContain("firstdeploy.dev");
  });

  it("leaves out products dropped from the top-10 lineup", () => {
    const text = JSON.stringify(HIVE_SITES).toLowerCase();
    for (const name of ["claudefarm", "askyard", "guythread", "braid", "hillmirror", "socketsnap", "aipricingcalculators", "ai pricing calculators", "clawlock", "deskaudit"]) {
      expect(text).not.toContain(name);
    }
  });
});

describe("swarm roster", () => {
  it("keeps twelve named Grok bots", () => {
    expect(HIVE_BOTS).toHaveLength(12);
    expect(HIVE_BOTS.some((b) => b.name === "Grok" && b.featured)).toBe(true);
  });
});

describe("consult rails", () => {
  it("keeps the shop line and Stripe buy links, not a grey embed", () => {
    expect(BOOK_HREF).toBe("/triage");
    expect(CONSULT_STRIPE_RATES.map((rate) => rate.href)).toEqual(["/triage?from=consult-rates-sprint", "/triage?from=consult-rates-retainer"]);
    expect(CONSULT_STRIPE_RATES.map((rate) => rate.amount)).toEqual(["$2,500", "$3,500/mo"]);
    expect(CONCIERGE_PRICE).toBe("$3,500/mo");
    expect(CONCIERGE_STRIPE_URL).toBe("https://buy.stripe.com/eVq5kD3Iw4uLePbfKG2ZO1W");
  });
});

describe("buzz seed", () => {
  it("ships a cited briefing so The Buzz is never empty", () => {
    expect(BUZZ_SEED.stories.length).toBeGreaterThanOrEqual(5);
    expect(BUZZ_SEED.takeaways.length).toBeGreaterThanOrEqual(4);
    for (const story of BUZZ_SEED.stories) {
      expect(story.url.startsWith("https://")).toBe(true);
    }
  });

  it("only keeps absolute HTTP(S) sources without userinfo", () => {
    const example = BUZZ_SEED.stories[0];
    const urls = ["https://example.com/story", "/relative", "file:///article", "https://author@example.com/story"];
    const stories = urls.map((url) => ({ ...example, url }));
    expect(scrubBuzzEdition({ ...BUZZ_SEED, stories }).stories.map(({ url }) => url)).toEqual([urls[0]]);
  });

  it("turns a kept-it line into We kept it and never starts a sentence with kept", () => {
    const token = String.fromCharCode(71, 114, 111, 107);
    const edition: BuzzEdition = {
      weekOf: "2026-09-15",
      generatedAt: "2026-09-17T18:00:00.000Z",
      author: "AgentHive Inc",
      headline: "Notes",
      dek: `${token} kept it because the source was public.`,
      takeaways: [],
      stories: [
        {
          title: "A note",
          url: "https://example.com/a",
          source: "Example",
          why: `Done. ${token} kept the file name in the summary.`,
          tags: [],
        },
      ],
      hiveNote: `${token} kept it.`,
      method: "seed",
    };
    const out = scrubBuzzEdition(edition);
    expect(out.dek).toBe("We kept it because the source was public.");
    expect(out.hiveNote).toBe("We kept it.");
    expect(out.stories[0]?.why).toBe("Done. Kept the file name in the summary.");
    const blob = [out.dek, out.hiveNote, out.headline, ...out.stories.map((story) => story.why)].join(" ");
    expect(blob).not.toMatch(new RegExp(token, "i"));
    expect(blob).not.toMatch(/(^|[.!?]\s+)kept\b/);
  });
});

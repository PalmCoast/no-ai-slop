import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { GO_LINKS, goTarget } from "../shared/go-links";
import { RD_FAQS, RD_INCIDENTS, RD_TIERS } from "../shared/readiness";
import { applyRouteHtml, jsonLdFor, PAGE_SEO, sitemapXml } from "../shared/seo";
import { render } from "../src/entry-server";

const root = fileURLToPath(new URL("..", import.meta.url));

describe("breach & outage readiness page", () => {
  const html = render("/readiness");
  it("is a real indexed route with an OG image", () => {
    const page = PAGE_SEO.find((p) => p.path === "/readiness");
    expect(page?.noindex).toBeFalsy();
    expect(page?.title).toContain("Breach & Outage Readiness Test");
    expect(page?.title).toMatch(/AgentHive Inc/);
    expect(page?.ogImage).toBe("https://agenthiveinc.com/og-readiness.png");
    expect(JSON.stringify(jsonLdFor(page!))).toContain("Service");
    const og = join(root, "public/og-readiness.png");
    expect(existsSync(og)).toBe(true);
    const png = readFileSync(og);
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
    const shell = readFileSync(join(root, "index.html"), "utf8");
    const headed = applyRouteHtml(shell, page!);
    expect(headed).toContain('name="twitter:card" content="summary_large_image"');
    expect(headed).toContain('property="og:image" content="https://agenthiveinc.com/og-readiness.png"');
    expect(headed).toContain('name="twitter:image" content="https://agenthiveinc.com/og-readiness.png"');
    expect(sitemapXml()).toContain("<loc>https://agenthiveinc.com/readiness</loc>");
  });
  it("every checkout tier has a live Stripe /go link with client_reference_id and UTMs", () => {
    expect(GO_LINKS["readiness-check"].url).toBe("https://buy.stripe.com/8x24gz5QE3qH0Yl5622ZO23");
    expect(GO_LINKS["readiness-tabletop"].url).toBe("https://buy.stripe.com/00weVdenaaT936t0PM2ZO24");
    for (const t of RD_TIERS.filter((x) => x.slug)) {
      expect(GO_LINKS[t.slug!].kind).toBe("stripe");
      expect(html).toContain(`/go/${t.slug}?from=`);
      expect(html).toContain(`data-product="${t.product}"`);
      const target = new URL(goTarget(t.slug!, "readiness-hero")!);
      expect(target.hostname).toBe("buy.stripe.com");
      expect(target.searchParams.get("client_reference_id")).toBe(`ah_readiness-hero_${t.slug}`);
      expect(target.searchParams.get("utm_source")).toBe("agenthiveinc.com");
      expect(target.searchParams.get("utm_medium")).toBe("hub");
      expect(target.searchParams.get("utm_campaign")).toBe(t.slug);
      expect(target.searchParams.get("utm_content")).toBe("readiness-hero");
    }
    const authorized = RD_TIERS.find((x) => x.id === "authorized")!;
    expect(authorized.slug).toBeUndefined();
    expect(authorized.price).toBe("from $3,500");
    expect(html).toContain("https://calendly.com/coltsinsider/30min");
    expect(html).not.toContain("/go/readiness-authorized");
  });
  it("registers the new products in buy-link-helper.js so buy_click does not log unknown", () => {
    const helper = readFileSync(join(root, "public/assets/buy-link-helper.js"), "utf8");
    for (const t of RD_TIERS.filter((x) => x.slug)) {
      expect(helper).toContain(`${t.product}:`);
      expect(helper).toContain(GO_LINKS[t.slug!].url);
      expect(helper).toContain(`/\\/go\\/${t.slug}(\\?|$)/`);
    }
  });
  it("ships the page copy verbatim, including the three incident source links", () => {
    const pageText = html.replaceAll("&amp;", "&").replaceAll("<!-- -->", "").replaceAll("&#x27;", "'");
    for (const phrase of [
      "Know your plan works before you need it.",
      "The Breach & Outage Readiness Test shows what would stop if a key service went down, what the workaround is, and who handles it, so your team has a written plan before the day you need one.",
      "Start the Readiness Check, $249",
      "Book a free 30-minute call",
      "Why this matters",
      "Most businesses run on a handful of outside services: email, cloud, payroll, payments, the bank, a password manager. If one has a bad day, do you know what to do, and who does it?",
      "Outages and breaches happen to big providers too. A written, tested plan helps any business keep working through one.",
      "What the test covers",
      "Your domains, from the outside. A passive check of TLS, email authentication, DNS, certificates and post-quantum readiness.",
      "The services you depend on. A vendor-dependency map built from a short intake: cloud, Microsoft 365 or Google, payroll, payments/POS, bank, password manager and key SaaS. For each one, it shows what breaks if it goes down and what the workaround is.",
      "Three ways to test your plan",
      "Readiness Check",
      "$249",
      "Tabletop Test",
      "$1,500",
      "Authorized Test",
      "from $3,500",
      "Book a call to scope it",
      "How it works",
      "Choose a tier",
      "Tell us what you rely on",
      "We check and map",
      "You get a plan",
      "Put your plan on paper before you need it.",
      "Start with the $249 Readiness Check, or book a free 30-minute call and we'll help you pick the right tier.",
      "(320) 335-6186",
    ]) {
      expect(pageText).toContain(phrase);
    }
    for (const t of RD_TIERS) {
      expect(pageText).toContain(t.blurb);
      expect(pageText).toContain(t.cta);
    }
    expect(RD_INCIDENTS).toHaveLength(3);
    for (const incident of RD_INCIDENTS) {
      expect(pageText).toContain(incident.date);
      expect(pageText).toContain(incident.text);
      expect(html).toContain(`href="${incident.url}"`);
      expect(pageText).toContain(`>${incident.source}</a>`);
    }
    for (const faq of RD_FAQS) {
      expect(pageText).toContain(faq.q);
      expect(pageText).toContain(faq.a);
    }
  });
  it("has prerender and Netlify redirects for /readiness", () => {
    const routes = readFileSync(join(root, "scripts/write-route-html.ts"), "utf8");
    const toml = readFileSync(join(root, "netlify.toml"), "utf8");
    expect(routes).toContain('"/readiness /readiness/index.html 200!"');
    expect(routes).toContain('"/readiness/ /readiness/index.html 200!"');
    expect(toml).toContain('from = "/readiness"');
    expect(toml).toContain('to = "/readiness/index.html"');
    expect(toml).toContain('from = "/readiness/"');
  });
  it("keeps forbidden words out of the page and source", () => {
    const src = readFileSync(join(root, "shared/readiness.ts"), "utf8") + readFileSync(join(root, "src/pages/Readiness.tsx"), "utf8");
    for (const text of [html, src]) {
      expect(text).not.toMatch(/guarantee|money-back|free[- ]trial|hack-proof|certified|compliant|\$70k|\$70,000|buy\.stripe\.com/i);
    }
  });
});

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { GO_LINKS, goTarget } from "../shared/go-links";
import { GO_PRICES } from "../shared/go-gate";
import { applyRouteHtml, jsonLdFor, PAGE_SEO, sitemapXml } from "../shared/seo";
import { UF_ARTICLE_PRERENDER_HTML, UF_OFFER_PRERENDER_HTML } from "../shared/umberFinchPrerender";
import {
  UF_ARTICLE_H1,
  UF_ARTICLE_PATH,
  UF_CTA_LABEL,
  UF_DISCLAIMER,
  UF_OFFER_H1,
  UF_OFFER_PATH,
  UF_PAY_LABEL,
  UF_PRODUCT,
  UF_STRIPE_URL,
  UF_THANKS_PATH,
} from "../shared/umberFinch";
import { render } from "../src/entry-server";
import { TRIAGE_SCHEDULE_URL } from "../shared/brand";

const root = fileURLToPath(new URL("..", import.meta.url));

describe("Umber Finch article and $99 cleanup", () => {
  const article = render(UF_ARTICLE_PATH);
  const offer = render(UF_OFFER_PATH);
  const thanks = render(UF_THANKS_PATH);

  it("indexes the article with canonical, OG, X card, Article JSON-LD and sitemap", () => {
    const page = PAGE_SEO.find((p) => p.path === UF_ARTICLE_PATH);
    expect(page?.noindex).toBeFalsy();
    expect(page?.title).toBe("Claude Desktop's Hidden Device Check, Called Spyware by Researchers | AgentHive Inc");
    expect(page?.ogType).toBe("article");
    expect(page?.ogImage).toBe("https://agenthiveinc.com/og-umber-finch.png");
    const offerPage = PAGE_SEO.find((p) => p.path === UF_OFFER_PATH);
    expect(offerPage?.ogImage).toBe("https://agenthiveinc.com/og-umber-finch.png");
    const ld = JSON.stringify(jsonLdFor(page!));
    expect(ld).toContain('"@type":"Article"');
    expect(ld).toContain(UF_ARTICLE_H1);
    const og = join(root, "public/og-umber-finch.png");
    expect(existsSync(og)).toBe(true);
    const png = readFileSync(og);
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
    const shell = readFileSync(join(root, "index.html"), "utf8");
    const headed = applyRouteHtml(shell, page!);
    expect(headed).toContain('rel="canonical" href="https://agenthiveinc.com/claude-desktop-umber-finch"');
    expect(headed).toContain('property="og:type" content="article"');
    expect(headed).toContain('name="twitter:card" content="summary_large_image"');
    expect(headed).toContain('property="og:image" content="https://agenthiveinc.com/og-umber-finch.png"');
    expect(headed).toContain('name="twitter:image" content="https://agenthiveinc.com/og-umber-finch.png"');
    const offerHeaded = applyRouteHtml(shell, offerPage!);
    expect(offerHeaded).toContain('property="og:image" content="https://agenthiveinc.com/og-umber-finch.png"');
    expect(offerHeaded).toContain('name="twitter:image" content="https://agenthiveinc.com/og-umber-finch.png"');
    expect(sitemapXml()).toContain("<loc>https://agenthiveinc.com/claude-desktop-umber-finch</loc>");
    expect(sitemapXml()).toContain("<loc>https://agenthiveinc.com/claude-desktop-cleanup</loc>");
    expect(sitemapXml()).not.toContain("/claude-desktop-cleanup/thanks");
  });

  it("keeps the article wording, both $99 CTAs, sources and disclaimer", () => {
    const text = article.replaceAll("&amp;", "&").replaceAll("<!-- -->", "").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
    for (const phrase of [
      UF_ARTICLE_H1,
      "Anthropic put an encrypted module named",
      "What shipped, and how quietly",
      "What the researchers found inside",
      "This was not a keylogger, and nobody cited here has shown it reading chats or documents.",
      "Anthropic's answer, and the removal",
      "What you can know about your own computer",
      "Our view",
      "If you want someone to check the machine for you",
      UF_DISCLAIMER,
      "https://symbolic.software/blog/2026-12-29-umber-finch/",
      "https://github.com/LayoutXML/Umber-Finch-check/issues/7",
    ]) {
      expect(text).toContain(phrase);
    }
    expect(article.split(UF_CTA_LABEL).length - 1).toBe(2);
    expect(article).toContain("/claude-desktop-cleanup?utm_source=agenthiveinc.com");
    expect(article).toContain("utm_content=article-mid");
    expect(article).toContain("utm_content=article-end");
    expect(article).not.toContain("/go/claude-cleanup");
  });

  it("ships the offer copy, one $99 button, and the remote-session line", () => {
    const text = offer.replaceAll("&amp;", "&").replaceAll("<!-- -->", "").replaceAll("&#x27;", "'");
    expect(text).toContain(UF_OFFER_H1);
    expect(text).toContain("This is a remote session run by Daniel Graham with you present.");
    expect(text).toContain("We never ask for passwords.");
    expect(text).not.toContain("with the customer present");
    expect(text).not.toContain("We will not ask for your passwords.");
    expect(text.split(/never ask for passwords|will not ask for your passwords/i).length - 1).toBe(1);
    expect(text).toContain(UF_PAY_LABEL);
    expect(offer.split(UF_PAY_LABEL).length - 1).toBe(1);
    expect(offer).toContain("/go/claude-cleanup?from=cleanup-hero");
    expect(offer).toContain(`data-product="${UF_PRODUCT}"`);
    expect(offer).toContain(`data-checkout="${UF_STRIPE_URL}"`);
    expect(text).toContain("(320) 335-6186");
  });

  it("wires /go/claude-cleanup like the other Stripe offers", () => {
    expect(GO_LINKS["claude-cleanup"].url).toBe(UF_STRIPE_URL);
    expect(GO_LINKS["claude-cleanup"].kind).toBe("stripe");
    expect(GO_PRICES["claude-cleanup"]).toEqual({ price: 99, billing: "once" });
    const target = new URL(goTarget("claude-cleanup", "cleanup-hero")!);
    expect(target.hostname).toBe("buy.stripe.com");
    expect(target.searchParams.get("client_reference_id")).toBe("ah_cleanup-hero_claude-cleanup");
    expect(target.searchParams.get("utm_source")).toBe("agenthiveinc.com");
    expect(target.searchParams.get("utm_medium")).toBe("hub");
    expect(target.searchParams.get("utm_campaign")).toBe("claude-cleanup");
    expect(target.searchParams.get("utm_content")).toBe("cleanup-hero");
    const helper = readFileSync(join(root, "public/assets/buy-link-helper.js"), "utf8");
    expect(helper).toContain("umberfinch99:");
    expect(helper).toContain(UF_STRIPE_URL);
    expect(helper).toContain("/\\/go\\/claude-cleanup(\\?|$)/");
  });

  it("noindexes the thank-you page and asks the buyer to book the consult calendar", () => {
    const page = PAGE_SEO.find((p) => p.path === UF_THANKS_PATH);
    expect(page?.noindex).toBe(true);
    const text = thanks.replaceAll("&amp;", "&").replaceAll("<!-- -->", "").replaceAll("&#x27;", "'");
    expect(text).toContain("Thanks for paying $99");
    expect(text).toContain("Join from the computer being checked");
    expect(text).toContain("We never ask for passwords.");
    expect(text).toContain("Daniel will email you at the address used at checkout.");
    expect(text).not.toContain("same calendar AgentHive uses for consultations");
    expect(text).not.toContain("intake form");
    expect(thanks).toContain(TRIAGE_SCHEDULE_URL);
    expect(thanks).toContain('data-ph-cta="claude-cleanup-book"');
    const thanksMain = thanks.split("<main>")[1]?.split("</main>")[0] ?? "";
    expect(thanksMain).not.toContain('data-ph-cta="triage"');
    expect(thanksMain).not.toMatch(/<form/i);
    const headed = applyRouteHtml(readFileSync(join(root, "index.html"), "utf8"), page!);
    expect(headed).toContain('name="robots" content="noindex, follow"');
  });

  it("puts the full article and offer copy into prerender bodyHtml", () => {
    const articlePage = { ...PAGE_SEO.find((p) => p.path === UF_ARTICLE_PATH)!, bodyHtml: UF_ARTICLE_PRERENDER_HTML };
    const offerPage = { ...PAGE_SEO.find((p) => p.path === UF_OFFER_PATH)!, bodyHtml: UF_OFFER_PRERENDER_HTML };
    const shell = readFileSync(join(root, "index.html"), "utf8");
    const articleHtml = applyRouteHtml(shell, articlePage).replaceAll("&quot;", '"').replaceAll("&amp;", "&");
    const offerHtml = applyRouteHtml(shell, offerPage).replaceAll("&quot;", '"').replaceAll("&amp;", "&");
    for (const phrase of [
      "What shipped, and how quietly",
      "What the researchers found inside",
      "Anthropic's answer, and the removal",
      "What you can know about your own computer",
      "Our view",
      "If you want someone to check the machine for you",
      "Sources",
      UF_DISCLAIMER,
      "https://symbolic.software/blog/2026-12-29-umber-finch/",
    ]) {
      expect(articleHtml).toContain(phrase);
    }
    expect(articleHtml).toContain(UF_ARTICLE_H1);
    expect(offerHtml).toContain("with you present");
    expect(offerHtml).toContain("What this service does not do");
    expect(offerHtml).toContain("See whether Claude Desktop is installed");
    expect(offerHtml).toContain(UF_PAY_LABEL);
  });

  it("adds footer and Buzz links, and prerender redirects", () => {
    const home = render("/");
    expect(home).not.toContain('href="/claude-desktop-umber-finch"');
    const buzz = render("/buzz");
    expect(buzz).toContain('href="/claude-desktop-umber-finch"');
    const routes = readFileSync(join(root, "scripts/write-route-html.ts"), "utf8");
    const toml = readFileSync(join(root, "netlify.toml"), "utf8");
    expect(routes).toContain('"/claude-desktop-umber-finch /claude-desktop-umber-finch/index.html 200!"');
    expect(toml).toContain('from = "/claude-desktop-cleanup/thanks"');
  });

  it("keeps forbidden campaign wording off the new pages", () => {
    for (const html of [article, offer, thanks]) {
      const stripped = html.replaceAll(UF_STRIPE_URL, "");
      expect(stripped).not.toMatch(/guarantee|money-back|free[- ]trial|refund|whop|netlify\.app|\borange\b|\brust\b/i);
      expect(stripped).not.toMatch(/buy\.stripe\.com/);
    }
  });
});

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { BUILD_FIRST_PAGES } from "../shared/buildFirst";
import { canonicalFor, jsonLdFor, PAGE_SEO, sitemapXml } from "../shared/seo";
import { render } from "../src/entry-server";

const corpRoot = fileURLToPath(new URL("..", import.meta.url));
const BANNED =
  /\$70k|70,000|70k|netlify\.app|90 days|money[- ]back|refund|guarantee|orange|calendly|386-276|915-294|nader|\bren\b|smith|forelot|spacex|whop|search console|\bpartner/i;

describe("build-first search pages (MAR-9)", () => {
  it("ships 5 pages with unique routes, titles and canonicals, in PAGE_SEO and the sitemap", () => {
    expect(BUILD_FIRST_PAGES).toHaveLength(5);
    const xml = sitemapXml();
    const publicXml = readFileSync(join(corpRoot, "public/sitemap.xml"), "utf8");
    expect(publicXml).toBe(xml);
    for (const page of BUILD_FIRST_PAGES) {
      const seo = PAGE_SEO.find((p) => p.path === page.path);
      expect(seo, page.path).toBeTruthy();
      expect(seo!.title).toMatch(/AgentHive Inc/);
      expect(seo!.description.length).toBeLessThanOrEqual(175);
      expect(xml).toContain(`<loc>${canonicalFor(page.path)}</loc>`);
      expect(readFileSync(join(corpRoot, "public/llms.txt"), "utf8")).toContain(canonicalFor(page.path));
    }
  });

  it("renders full static copy, one h1, a tagged Get My Free Prototype CTA (never /go/triage), internal links and valid JSON-LD", () => {
    for (const page of BUILD_FIRST_PAGES) {
      const html = render(page.path);
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(html).toContain(`/triage?from=bf-${page.key}-hero`);
      expect(html).toContain(`/triage?from=bf-${page.key}-final`);
      expect(html).toContain("Get My Free Prototype");
      expect(html).not.toContain("/go/triage");
      expect(html).toContain("tel:+13203356186");
      expect(html).toContain("(320) 335-6186");
      for (const other of BUILD_FIRST_PAGES.filter((p) => p.path !== page.path)) {
        expect(html).toContain(`href="${other.path}"`);
      }
      const seo = PAGE_SEO.find((p) => p.path === page.path)!;
      expect(seo.bodyHtml).not.toContain("/go/triage");
      expect(seo.bodyHtml).toContain(`/triage?from=bf-${page.key}-prerender`);
      const ld = JSON.stringify(jsonLdFor(seo));
      expect(ld).toContain("FAQPage");
      expect(ld).toContain("BreadcrumbList");
      expect(ld).toContain('"Service"');
      expect(() => JSON.parse(ld)).not.toThrow();
    }
  });

  it("keeps banned terms, price figures and competitor links out of the copy", () => {
    for (const page of BUILD_FIRST_PAGES) {
      const text = JSON.stringify(page) + render(page.path).split("<footer")[0] + (PAGE_SEO.find((p) => p.path === page.path)!.bodyHtml);
      expect(text).not.toMatch(BANNED);
      expect(text).not.toMatch(/\$\d/);
      expect(text).not.toMatch(/https?:\/\/(?!agenthiveinc\.com)/);
      expect(text).not.toMatch(/\u2014/);
    }
  });

  it("keeps the build-first guides discoverable through the footer, without a homepage pitch", () => {
    const home = render("/");
    const [main, footer] = home.split("<footer");
    const guide = BUILD_FIRST_PAGES[0];
    expect(footer).toContain(`href="${guide.path}"`);
    for (const page of BUILD_FIRST_PAGES) expect(main).not.toContain(`href="${page.path}"`);
    for (const page of BUILD_FIRST_PAGES.slice(1)) expect(render(guide.path)).toContain(`href="${page.path}"`);
  });
});

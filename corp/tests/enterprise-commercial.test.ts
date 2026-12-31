import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { RETAINER_TERMS, SERVICES } from "../shared/commercial";
import { ENTERPRISE_PAGE_SEO, sitemapXml } from "../shared/seo";
import { render } from "../src/entry-server";

describe("enterprise offer and route contract", () => {
  it("uses the 2027 offer ladder on the homepage and keeps prior service pages in llms.txt", () => {
    const llms = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
    const home = render("/");
    expect(home).toContain("$397");
    expect(home).toContain("from $2,500");
    expect(home).toContain("from $500/month");
    expect(home).not.toContain("$3,500");
    for (const offer of Object.values(SERVICES)) {
      const line = llms.split("\n").find((text) => text.includes(`https://agenthiveinc.com${offer.path})`));
      expect(line).toContain(offer.name);
      expect(line).toContain(offer.priceLabel);
    }
    expect(render(SERVICES.sprint.path)).toContain(SERVICES.sprint.duration);
    expect(render(SERVICES.retainer.path)).toContain(RETAINER_TERMS);
    expect(llms).toContain(RETAINER_TERMS);
    expect(llms).not.toMatch(/month to month|cancel any month|three.month minimum/i);
  });

  it("renders a single unique heading for each enterprise route and excludes confirmation from sitemap", () => {
    const sitemap = sitemapXml();
    const headings = ENTERPRISE_PAGE_SEO.map(({ path, h1, noindex }) => {
      const html = render(path);
      expect(html.match(/<h1(?:\s|>)/g), path).toHaveLength(1);
      expect(html).toContain(h1);
      const entry = `<loc>https://agenthiveinc.com${path}</loc>`;
      if (noindex) expect(sitemap).not.toContain(entry);
      else expect(sitemap).toContain(entry);
      return h1;
    });
    expect(new Set(headings).size).toBe(ENTERPRISE_PAGE_SEO.length);
  });
});

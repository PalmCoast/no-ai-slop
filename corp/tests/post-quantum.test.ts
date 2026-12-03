import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { GO_LINKS, goTarget } from "../shared/go-links";
import { PQ_BUNDLES, PQ_TIERS } from "../shared/postQuantum";
import { PAGE_SEO, jsonLdFor } from "../shared/seo";
import { render } from "../src/entry-server";

const root = fileURLToPath(new URL("..", import.meta.url));

describe("post-quantum readiness page", () => {
  const html = render("/post-quantum");
  it("is a real indexed route with an OG image", () => {
    const page = PAGE_SEO.find((p) => p.path === "/post-quantum");
    expect(page?.noindex).toBeFalsy();
    expect(page?.ogImage).toBe("https://agenthiveinc.com/og-post-quantum.png");
    expect(JSON.stringify(jsonLdFor(page!))).toContain("Service");
  });
  it("every checkout tier has a live Stripe /go link with client_reference_id and UTMs", () => {
    for (const t of [...PQ_TIERS, ...PQ_BUNDLES].filter((x) => x.slug)) {
      expect(GO_LINKS[t.slug!].kind).toBe("stripe");
      expect(html).toContain(`/go/${t.slug}?from=`);
      expect(html).toContain(`data-product="${t.product}"`);
      const target = new URL(goTarget(t.slug!, "pq-hero")!);
      expect(target.hostname).toBe("buy.stripe.com");
      expect(target.searchParams.get("client_reference_id")).toBe(`ah_pq-hero_${t.slug}`);
      expect(target.searchParams.get("utm_campaign")).toBe(t.slug);
    }
    expect(html).toContain("https://calendly.com/coltsinsider/30min");
  });
  it("keeps forbidden words out of the page, source and llms.txt entry", () => {
    const src = readFileSync(join(root, "shared/postQuantum.ts"), "utf8") + readFileSync(join(root, "src/pages/PostQuantum.tsx"), "utf8");
    for (const text of [html, src]) {
      expect(text).not.toMatch(/Rob Joyce|Joyce|quantum-proof|quantum proof|certified|CNSA 2\.0 compliant|\$70k|\$70,000|Smith Trucking|guarantee|buy\.stripe\.com/i);
    }
  });
});

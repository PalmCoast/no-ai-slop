import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { render } from "../src/entry-server";

const root = fileURLToPath(new URL("..", import.meta.url));

describe("Buzz hero crown mark", () => {
  it("renders the crowned bee with intrinsic dimensions", () => {
    const html = render("/buzz");
    expect(html).toContain('class="hex-art"');
    expect(html).toContain('src="/brand/mark-crown.webp"');
    expect(html).toContain('width="720"');
    expect(html).toContain('height="1073"');
  });

  it("keeps replaced images on their natural aspect ratio", () => {
    const css = readFileSync(join(root, "src/styles.css"), "utf8");
    expect(css).toContain("img { max-width: 100%; height: auto; display: block; }");
    const hexArt = css.slice(css.indexOf(".hex-art {"), css.indexOf(".pricing-box"));
    expect(hexArt).toContain("height: auto");
    expect(hexArt).toContain("aspect-ratio: 720 / 1073");
    expect(hexArt).toContain("object-fit: contain");
  });
});

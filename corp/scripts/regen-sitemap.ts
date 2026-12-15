import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sitemapIndexXml, sitemapXml } from "../shared/seo.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
writeFileSync(join(root, "public", "sitemap.xml"), sitemapXml());
writeFileSync(join(root, "public", "sitemaps.xml"), sitemapIndexXml());
console.log("wrote public/sitemap.xml public/sitemaps.xml");

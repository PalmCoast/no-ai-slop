#!/usr/bin/env node
/**
 * Ping IndexNow with every URL in public/sitemap.xml.
 *
 * Dry-run by default: prints the payload and exits without any network call.
 * Atlas runs `node scripts/ping-indexnow.mjs --submit` AFTER the Netlify
 * deploy is live, so the key file (public/<key>.txt) is served at the host.
 * Do not run --submit from CI or the build.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "agenthiveinc.com";
const KEY_RE = /^[0-9a-f]{32}$/;

function findKeys() {
  // Newest key file first, so a freshly minted key wins over the shared legacy keys.
  return readdirSync(join(root, "public"))
    .filter((name) => KEY_RE.test(name.replace(/\.txt$/, "")))
    .map((name) => ({ key: name.replace(/\.txt$/, ""), mtime: statSync(join(root, "public", name)).mtimeMs }))
    .sort((a, b) => b.mtime - a.mtime)
    .map((entry) => entry.key);
}

const sitemap = readFileSync(join(root, "public", "sitemap.xml"), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const keys = findKeys();
const key = process.env.INDEXNOW_KEY || keys[0];
if (!key || !KEY_RE.test(key)) {
  console.error("No 32-hex IndexNow key found in public/. Aborting.");
  process.exit(1);
}
const body = {
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${key}.txt`,
  urlList,
};

if (!process.argv.includes("--submit")) {
  console.log(`IndexNow dry-run: ${urlList.length} URLs, key ${key}`);
  console.log(`keyLocation: ${body.keyLocation}`);
  console.log("First URLs:");
  for (const url of urlList.slice(0, 5)) console.log(`  ${url}`);
  console.log("Re-run with --submit after deploy to actually ping IndexNow.");
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});
console.log(`IndexNow submit: HTTP ${res.status} for ${urlList.length} URLs (key ${key})`);
if (!res.ok) process.exit(1);

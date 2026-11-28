#!/usr/bin/env node
// render.mjs — render page.html to entry.png with headless Chromium.
// Usage: node render.mjs <page.html> <out.png> [width] [height]
// Defaults: 1024 x 1024. Stdlib only (child_process, fs, path, crypto, os).
// Chromium lookup: $CHROMIUM_PATH, then the Playwright headless-shell
// builds (1255, then 1148), then the full chromium builds.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { homedir } from "node:os";

function findChromium() {
  const candidates = [];
  if (process.env.CHROMIUM_PATH) candidates.push(process.env.CHROMIUM_PATH);
  const cache = resolve(homedir(), ".cache", "ms-playwright");
  candidates.push(
    resolve(cache, "chromium_headless_shell-1255", "chrome-headless-shell-linux64", "chrome-headless-shell"),
    resolve(cache, "chromium_headless_shell-1148", "chrome-headless-shell-linux64", "chrome-headless-shell"),
    resolve(cache, "chromium-1255", "chrome-linux", "chrome"),
    resolve(cache, "chromium-1148", "chrome-linux", "chrome")
  );
  return candidates.filter((c) => existsSync(c));
}

function main() {
  const [pageArg, outArg, widthArg, heightArg] = process.argv.slice(2);
  if (!pageArg || !outArg) {
    console.error("usage: node render.mjs <page.html> <out.png> [width] [height]");
    process.exit(2);
  }
  const page = resolve(pageArg);
  const out = resolve(outArg);
  const width = parseInt(widthArg || "1024", 10);
  const height = parseInt(heightArg || "1024", 10);
  if (!existsSync(page)) {
    console.error("page not found: " + page);
    process.exit(2);
  }
  const chromiums = findChromium();
  if (chromiums.length === 0) {
    console.error("no Chromium binary found (set CHROMIUM_PATH)");
    process.exit(2);
  }
  let lastErr = "";
  for (const chromium of chromiums) {
    const args = [
      "--headless",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${width},${height}`,
      `--screenshot=${out}`,
      "file://" + page,
    ];
    const res = spawnSync(chromium, args, { encoding: "utf8", timeout: 120000 });
    if (res.error) { lastErr = res.error.message; continue; }
    if (res.status !== 0) {
      lastErr = "exit " + res.status + (res.stderr ? ": " + res.stderr.slice(-500) : "");
      continue;
    }
    if (!existsSync(out)) { lastErr = "no output written"; continue; }
    const buf = readFileSync(out);
    const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    if (!buf.subarray(0, 8).equals(magic)) { lastErr = "output is not a PNG"; continue; }
    const sha = createHash("sha256").update(buf).digest("hex");
    console.log(`OK ${out} ${buf.length} bytes sha256=${sha}`);
    return;
  }
  console.error("all Chromium binaries failed: " + lastErr);
  process.exit(1);
}

main();

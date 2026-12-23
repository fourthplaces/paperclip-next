#!/usr/bin/env node
/**
 * Bundle packages/pc-dom/src/index.ts into the canonical pre-stripped ES module embedded
 * by paperclip-html (`crates/paperclip-html/runtime/pc-dom.mjs`).
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "../../..");
const entry = resolve(repoRoot, "packages/pc-dom/src/index.ts");
const outFile = resolve(repoRoot, "crates/paperclip-html/runtime/pc-dom.mjs");

const args = [
  entry,
  "--bundle",
  "--format=esm",
  "--target=es2020",
  "--banner:js=// Generated from packages/pc-dom/src/index.ts — Canonical zero-dependency Paperclip Direct-DOM runtime (pc-dom.mjs).",
  `--outfile=${outFile}`,
];

const localEsbuild = [
  resolve(repoRoot, "node_modules/.bin/esbuild"),
  resolve(repoRoot, "../dotwork/node_modules/.pnpm/node_modules/.bin/esbuild"),
].find((p) => existsSync(p));

if (localEsbuild) {
  execFileSync(localEsbuild, args, { stdio: "inherit" });
} else {
  execFileSync("npx", ["--yes", "esbuild", ...args], { stdio: "inherit" });
}

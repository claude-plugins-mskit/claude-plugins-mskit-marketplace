#!/usr/bin/env node
// Consistency checks for a Claude Code plugin marketplace that
// `claude plugin validate` does not perform. Exits 1 on any problem.
// Usage: node scripts/check-catalog.mjs [marketplace-root]
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const root = resolve(process.argv[2] ?? repoRoot);
const manifestPath = join(root, ".claude-plugin", "marketplace.json");
const pluginNamePattern = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

const problems = [];
const isDirectory = (path) => existsSync(path) && statSync(path).isDirectory();
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

let marketplace;
try {
  marketplace = readJson(manifestPath);
} catch (error) {
  console.error(`✘ Cannot read ${manifestPath}: ${error.message}`);
  process.exit(1);
}

const marketName = marketplace.name;
const readmePath = join(root, "README.md");
const readme = existsSync(readmePath) ? readFileSync(readmePath, "utf8") : "";
if (!readme) {
  problems.push("README.md: missing at the marketplace root");
}

const plugins = Array.isArray(marketplace.plugins) ? marketplace.plugins : [];
if (plugins.length === 0) {
  problems.push("plugins: the marketplace lists no plugins");
}

plugins.forEach((entry, index) => {
  const id = entry.name;

  if (typeof id !== "string" || !pluginNamePattern.test(id)) {
    problems.push(`plugins[${index}]: invalid or missing name ${JSON.stringify(id)}`);
    return;
  }

  if (typeof entry.description !== "string" || !entry.description.trim()) {
    problems.push(`${id}: the marketplace entry has no description`);
  }
  if (entry.version !== undefined) {
    problems.push(`${id}: the entry sets version; keep version only in plugin.json`);
  }
  if (readme && !readme.includes(`${id}@${marketName}`)) {
    problems.push(`${id}: README.md does not mention the install id ${id}@${marketName}`);
  }

  // Remote sources (github, git-subdir, npm, ...) cannot be checked offline.
  if (typeof entry.source !== "string") {
    return;
  }
  if (!entry.source.startsWith("./")) {
    problems.push(`${id}: relative source must start with "./" (got ${entry.source})`);
    return;
  }

  const pluginRoot = resolve(root, entry.source);
  if (!isDirectory(pluginRoot)) {
    problems.push(`${id}: source directory does not exist: ${entry.source}`);
    return;
  }

  const pluginManifestPath = join(pluginRoot, ".claude-plugin", "plugin.json");
  if (!existsSync(pluginManifestPath)) {
    problems.push(`${id}: ${entry.source}/.claude-plugin/plugin.json is missing`);
    return;
  }

  let manifest;
  try {
    manifest = readJson(pluginManifestPath);
  } catch (error) {
    problems.push(`${id}: plugin.json is not valid JSON (${error.message})`);
    return;
  }

  if (manifest.name !== id) {
    problems.push(`${id}: entry name differs from the plugin.json name "${manifest.name}"`);
  }
  if (typeof manifest.version !== "string" || !manifest.version) {
    problems.push(`${id}: plugin.json has no version; bump it on every release`);
  }
  if (!existsSync(join(pluginRoot, "README.md"))) {
    problems.push(`${id}: ${entry.source}/README.md is missing`);
  }
});

if (problems.length > 0) {
  for (const problem of problems) {
    console.error(`✘ ${problem}`);
  }
  console.error(`\n${problems.length} problem(s) found in ${manifestPath}`);
  process.exit(1);
}

console.log(`✔ Catalog is consistent: ${plugins.length} plugin(s) in "${marketName}"`);

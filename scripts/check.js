import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const required = [
  "README.md",
  "LICENSE",
  "docs/task-based-routing.md",
  "docs/fallback.md",
  "docs/custom-base-url.md",
  "docs/sdk-migration.md",
  "docs/security-checklist.md",
  "docs/provider-disclosure.md",
  "examples/node/task-router.mjs",
  "examples/python/task_router.py",
  "examples/curl/chat-completion.sh"
];

const secretPatterns = [
  /\bsk-[A-Za-z0-9_-]{20,}\b/g,
  /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /Authorization:\s*Bearer\s+(?!\$OPENAI_API_KEY)[A-Za-z0-9._-]{12,}/gi
];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    const rel = relative(root, path);
    if ([".git", "node_modules", "dist", "coverage"].includes(name)) return [];
    if (statSync(path).isDirectory()) return walk(path);
    return [rel];
  });
}

function fail(message) {
  console.error(`check failed: ${message}`);
  process.exitCode = 1;
}

for (const file of required) {
  try {
    statSync(join(root, file));
  } catch {
    fail(`missing ${file}`);
  }
}

const files = walk(root).filter((file) => !file.endsWith(".png") && !file.endsWith(".jpg"));
for (const file of files) {
  const text = readFileSync(join(root, file), "utf8");
  for (const pattern of secretPatterns) {
    const matches = text.match(pattern);
    if (matches) fail(`possible secret in ${file}: ${matches[0].slice(0, 12)}...`);
  }
}

const readme = readFileSync(join(root, "README.md"), "utf8");
if (!readme.includes("utm_source=github")) fail("README is missing UTM link");
if (!readme.includes("Provider-Neutral")) fail("README is missing provider-neutral positioning");
if (!readme.includes("TKEN Disclosure")) fail("README is missing TKEN disclosure");

if (process.exitCode) process.exit(process.exitCode);
console.log(`ok: ${required.length} required files and ${files.length} scanned files`);

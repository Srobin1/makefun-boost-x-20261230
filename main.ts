// Entry program for the make.fun Boost X round of 30 December 2026.
// Reads POSTS.json next to this file and prints each entered post link.
// Node 22 standard library only; no dependencies, no network calls.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));

if (!Array.isArray(manifest.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}

for (const [index, link] of manifest.posts.entries()) {
  if (typeof link !== "string" || !link.startsWith("https://x.com/")) {
    throw new Error(`post ${index + 1} is not an X link: ${link}`);
  }
  console.log(`post ${index + 1}: ${link}`);
}
console.log(`${manifest.posts.length} post(s) entered for boost-x-daily-20261230-2000`);

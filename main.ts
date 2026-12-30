// Prints the quote posts entered in the make.fun Boost X bounty for
// the round of 30 December 2026, in the order they went up. The list
// lives in POSTS.json beside this file. Node 22, standard library.

import { readFileSync } from "node:fs";

const here = new URL("./POSTS.json", import.meta.url);
const raw = readFileSync(here, "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

const entries = Array.isArray(data.posts)
  ? data.posts.filter(
      (value): value is string =>
        typeof value === "string" && value.trim().length > 0,
    )
  : [];

if (entries.length === 0) {
  console.error("No quote posts recorded in POSTS.json yet.");
  process.exit(1);
}

console.log(`Boost X round of 30 Dec 2026 — ${entries.length} quote(s):`);
for (const [index, link] of entries.entries()) {
  console.log(`  ${index + 1}. ${link}`);
}
console.log("Closes 03:00 on 1 Jan 2027 (Asia/Bangkok).");

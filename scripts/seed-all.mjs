#!/usr/bin/env node
// Run every seed script in order. Requires NEXT_PUBLIC_SANITY_PROJECT_ID,
// NEXT_PUBLIC_SANITY_DATASET and SANITY_API_WRITE_TOKEN in .env.local.
//
// ⚠️  DESTRUCTIVE: every seed uses `createOrReplace`, which OVERWRITES the
// whole document — including any text edited in the Studio. Treat the Studio
// as the source of truth once content goes live; do NOT re-run these against a
// dataset with real edits. To add/replace a single field or asset on an
// existing document, write a one-off `client.patch(id).set({...})` instead.
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));

const scripts = [
  "seed-articles.mjs",
  "seed-home.mjs",
  "seed-products.mjs",
  "seed-developers.mjs",
  "seed-customers.mjs",
  "seed-pricing.mjs",
  "seed-about.mjs",
  "seed-contact.mjs",
  "seed-legal.mjs",
];

for (const script of scripts) {
  console.log(`\n▶ ${script}`);
  const result = spawnSync("node", [join(here, script)], { stdio: "inherit" });
  if (result.status !== 0) {
    console.error(`✗ ${script} failed`);
    process.exit(result.status ?? 1);
  }
}

console.log("\n✓ All content seeded.");

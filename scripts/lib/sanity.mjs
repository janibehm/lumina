// Shared helpers for the one-off content seed scripts.
//
// Usage: set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and
// SANITY_API_WRITE_TOKEN in .env.local, then `npm run seed`.
import dotenv from "dotenv";
import { createClient } from "@sanity/client";

// Next.js keeps secrets in .env.local; load it first, then fall back to .env.
dotenv.config({ path: ".env.local" });
dotenv.config();

export function getClient() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;

  if (!projectId) throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
  if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN (create one at https://www.sanity.io/manage)");

  return createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });
}

let counter = 0;
function nextKey() {
  counter += 1;
  return `k${counter.toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Recursively add `_key` to every object that lives inside an array, as
 * Sanity requires. Lets seed authors write plain nested objects.
 */
export function withKeys(value) {
  if (Array.isArray(value)) {
    return value.map((item) =>
      item && typeof item === "object"
        ? { _key: nextKey(), ...withKeys(item) }
        : item,
    );
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, val] of Object.entries(value)) out[key] = withKeys(val);
    return out;
  }
  return value;
}

/** Build a page document from a slug, title and ordered blocks. */
export function pageDoc({ slug, title, seoDescription, blocks }) {
  return withKeys({
    _id: `page-${slug}`,
    _type: "page",
    title,
    slug: { _type: "slug", current: slug },
    seoDescription,
    blocks,
  });
}

/** createOrReplace a batch of documents in a single transaction. */
export async function seed(docs) {
  const client = getClient();
  const tx = client.transaction();
  for (const doc of docs) tx.createOrReplace(doc);
  const result = await tx.commit();
  console.log(`Seeded ${docs.length} document(s): ${docs.map((d) => d._id).join(", ")}`);
  return result;
}

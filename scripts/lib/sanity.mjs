// Shared helpers for the one-off content seed scripts.
//
// Usage: set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and
// SANITY_API_WRITE_TOKEN in .env.local, then `npm run seed`.
import { readFileSync } from "node:fs";
import { basename } from "node:path";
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

/**
 * Upload a local file as a Sanity image asset and return an `image` field
 * object referencing it. Sanity content-addresses assets by hash, so
 * re-running the seed reuses the same asset instead of creating duplicates.
 */
export async function uploadImage(client, filePath, { alt } = {}) {
  const asset = await client.assets.upload("image", readFileSync(filePath), {
    filename: basename(filePath),
  });
  return { _type: "image", ...(alt ? { alt } : {}), asset: { _type: "reference", _ref: asset._id } };
}

/**
 * Build an `image` field object referencing an asset already in Sanity,
 * looked up by its original filename. Use this when the source files no
 * longer live in the repo (they were uploaded in an earlier seed run).
 */
export async function imageByFilename(client, filename, { alt } = {}) {
  const assetId = await client.fetch(
    `*[_type == "sanity.imageAsset" && originalFilename == $filename] | order(_updatedAt desc)[0]._id`,
    { filename },
  );
  if (!assetId) throw new Error(`No uploaded image asset found for "${filename}"`);
  return { _type: "image", ...(alt ? { alt } : {}), asset: { _type: "reference", _ref: assetId } };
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

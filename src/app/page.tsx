import Link from "next/link";
import { BlockRenderer } from "@/components/block-renderer";
import { client } from "../../sanity/client";
import { homePageQuery, legacyHomePageQuery } from "../../sanity/queries";

type HomePage = {
  _id: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  blocks: Array<{ _key: string; _type: string } & Record<string, unknown>>;
};

function envConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET,
  );
}

async function getHomePage(): Promise<HomePage | null> {
  if (!envConfigured()) return null;
  try {
    const singleton = await client.fetch<HomePage | null>(homePageQuery);
    if (singleton?.blocks?.length) return singleton;
    return await client.fetch<HomePage | null>(legacyHomePageQuery);
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[home] Sanity fetch failed:", error);
    }
    return null;
  }
}

export async function generateMetadata() {
  const page = await getHomePage();
  if (!page) return {};
  return { title: page.seoTitle ?? page.title, description: page.seoDescription };
}

export default async function Home() {
  const page = await getHomePage();

  if (page?.blocks?.length) {
    return <BlockRenderer blocks={page.blocks} />;
  }

  // Fallback hero so the app renders before a Sanity dataset is wired up.
  return (
    <main>
      <section className="section">
        <div className="container narrow" style={{ textAlign: "center", paddingTop: 64 }}>
          <span className="eyebrow">Lumina starter</span>
          <h1 className="t-display">Move money like it&rsquo;s data.</h1>
          <p className="lead" style={{ margin: "20px auto 32px" }}>
            One API for the full life of a transaction. Connect a Sanity dataset and seed the
            content to render the full marketing site through the block system.
          </p>
          <div className="cta-actions">
            <Link className="btn btn-primary" href="/studio">
              Open Studio
            </Link>
            <Link className="btn btn-ghost" href="/developers">
              Developers
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

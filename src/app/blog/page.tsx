import { BlogIndex } from "@/components/blog/blog-index";
import { Reveal } from "@/components/blocks/reveal";
import { client } from "../../../sanity/client";
import { articlesListQuery } from "../../../sanity/queries";
import type { ArticleCardData } from "@/components/blocks/shared/article-card";

export const metadata = {
  title: "Blog",
  description: "Engineering notes and product decisions, written by the people who made them.",
};

function envConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET,
  );
}

async function getArticles(): Promise<ArticleCardData[]> {
  if (!envConfigured()) return [];
  try {
    return (await client.fetch<ArticleCardData[]>(articlesListQuery)) ?? [];
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <main>
      <section className="blog-hero">
        <div className="container">
          <Reveal as="h1" className="t-1">
            Writing.
          </Reveal>
          <p className="lead" style={{ marginTop: 14, marginBottom: 40 }}>
            Engineering notes and product decisions, written by the people who made them.
          </p>
          {articles.length ? (
            <BlogIndex articles={articles} />
          ) : (
            <p className="muted">No posts yet. Add articles in the Studio to populate the blog.</p>
          )}
        </div>
      </section>

      <section className="cta-block">
        <div className="container">
          <Reveal as="h2">Get the changelog.</Reveal>
          <p className="lead" style={{ maxWidth: "42ch" }}>
            One email a month. What shipped, what changed, no marketing.
          </p>
          <div className="cta-actions">
            <form className="newsletter" style={{ maxWidth: 380 }} action="#">
              <input type="email" placeholder="you@company.com" aria-label="Email" />
              <button className="btn btn-primary btn-sm" type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

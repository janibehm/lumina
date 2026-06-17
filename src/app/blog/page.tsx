import BlogIndexBlock from "@/components/blocks/blog/blog-index";
import CtaBlock from "@/components/blocks/shared/cta";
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
      <BlogIndexBlock
        heading="Writing."
        lead="Engineering notes and product decisions, written by the people who made them."
        articles={articles}
      />
      <CtaBlock
        newsletter
        heading="Get the changelog."
        lead="One email a month. What shipped, what changed, no marketing."
      />
    </main>
  );
}

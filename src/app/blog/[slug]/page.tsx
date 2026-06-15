import { notFound } from "next/navigation";
import type { PortableTextBlock } from "@portabletext/react";
import { cn } from "@/lib/styles";
import { formatDate } from "@/lib/format";
import { ProseRenderer } from "@/components/blog/prose-renderer";
import { client } from "../../../../sanity/client";
import { articleBySlugQuery, articleSlugsQuery } from "../../../../sanity/queries";

type Article = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  readingTimeMinutes?: number;
  artVariant?: string;
  artGrid?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  category?: { title?: string; slug?: string } | null;
  author?: { name?: string; role?: string } | null;
  body?: PortableTextBlock[];
};

function envConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET,
  );
}

async function getArticle(slug: string): Promise<Article | null> {
  if (!envConfigured()) return null;
  try {
    return await client.fetch<Article | null>(articleBySlugQuery, { slug });
  } catch {
    return null;
  }
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  if (!envConfigured()) return [];
  try {
    const slugs = await client.fetch<string[]>(articleSlugsQuery);
    return (slugs ?? []).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <main>
      <div className={cn("art-hero", `art-${article.artVariant || "a"}`, article.artGrid && "art-grid")} />
      <header className="art-head">
        <div className="meta">
          {article.category?.title ? <span>{article.category.title}</span> : null}
          <span>{formatDate(article.publishedAt)}</span>
          {article.readingTimeMinutes ? <span>{article.readingTimeMinutes} min</span> : null}
        </div>
        <h1>{article.title}</h1>
        {article.excerpt ? <p className="standfirst">{article.excerpt}</p> : null}
        {article.author?.name ? (
          <p className="caption" style={{ marginTop: 20 }}>
            By {article.author.name}
            {article.author.role ? ` · ${article.author.role}` : ""}
          </p>
        ) : null}
      </header>
      <article className="art-layout">
        <ProseRenderer value={article.body} />
      </article>
      <div className="section" />
    </main>
  );
}

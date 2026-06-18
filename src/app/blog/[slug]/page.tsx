import Link from "next/link";
import { notFound } from "next/navigation";
import type { PortableTextBlock } from "@portabletext/react";
import { ArticleBack } from "@/components/blog/article-back";
import { cn } from "@/lib/styles";
import { formatDate } from "@/lib/format";
import { ProseRenderer } from "@/components/blog/prose-renderer";
import type { SanityImageRef } from "@/components/blocks/types";
import { urlFor } from "../../../../sanity/image";
import { client } from "../../../../sanity/client";
import { articleBySlugQuery, articleSlugsQuery, latestArticleLinksQuery } from "../../../../sanity/queries";

type Article = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  readingTimeMinutes?: number;
  artVariant?: string;
  artGrid?: boolean;
  coverImage?: SanityImageRef | null;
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

type ArticleLink = { title?: string; slug?: string };

async function getLatest(slug: string): Promise<ArticleLink[]> {
  if (!envConfigured()) return [];
  try {
    return (await client.fetch<ArticleLink[]>(latestArticleLinksQuery, { slug })) ?? [];
  } catch {
    return [];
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
  const latest = await getLatest(slug);

  return (
    <>
      <ArticleBack />
      {article.coverImage?.asset ? (
        <div className="art-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={urlFor(article.coverImage).width(1600).url()} alt={article.coverImage.alt ?? ""} />
        </div>
      ) : (
        <div className={cn("art-hero", `art-${article.artVariant || "a"}`, article.artGrid && "art-grid")} />
      )}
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
      <div className="art-more">
        <Link href="/blog" className="link-arrow link-accent">
          More reading
        </Link>
      </div>
      {latest.length ? (
        <nav className="art-latest" aria-label="Latest articles">
          <div className="art-latest-head">Latest articles</div>
          <ul>
            {latest.map((item) => (
              <li key={item.slug}>
                <Link href={item.slug ? `/blog/${item.slug}` : "/blog"}>
                  <span>{item.title}</span>
                  <span className="art-latest-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <div className="section" />
    </>
  );
}

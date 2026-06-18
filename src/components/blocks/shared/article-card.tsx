import Link from "next/link";
import { cn } from "@/lib/styles";
import { formatDate } from "@/lib/format";
import { urlFor } from "../../../../sanity/image";
import type { SanityImageRef } from "../types";

export type ArticleCardData = {
  _id?: string;
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  category?: { title?: string; slug?: string } | null;
  artVariant?: string;
  artGrid?: boolean;
  coverImage?: SanityImageRef | null;
};

/**
 * The card/hero cover area. Renders the uploaded `coverImage` when present
 * (the gradient vignette `.post-art::after` still blends its edges), and
 * falls back to the abstract gradient recipe (`art-a`…`art-f`) otherwise.
 */
export function ArticleArt({ article }: { article: ArticleCardData }) {
  const cover = article.coverImage?.asset ? article.coverImage : null;
  if (cover) {
    return (
      <div className="post-art">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={urlFor(cover).width(900).url()} alt={cover.alt ?? ""} loading="lazy" />
      </div>
    );
  }
  return <div className={cn("post-art", `art-${article.artVariant || "a"}`, article.artGrid && "art-grid")} />;
}

/** A single blog post card — cover image when set, else abstract gradient art. */
export function ArticleCard({ article }: { article: ArticleCardData }) {
  const href = article.slug ? `/blog/${article.slug}` : "/blog";
  return (
    <Link className="post-card" href={href}>
      <ArticleArt article={article} />
      <div className="meta">
        {article.category?.title ? <span>{article.category.title}</span> : null}
        <span>{formatDate(article.publishedAt)}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
    </Link>
  );
}

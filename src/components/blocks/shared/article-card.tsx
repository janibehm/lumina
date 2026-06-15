import Link from "next/link";
import { cn } from "@/lib/styles";
import { formatDate } from "@/lib/format";

export type ArticleCardData = {
  _id?: string;
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  category?: { title?: string; slug?: string } | null;
  artVariant?: string;
  artGrid?: boolean;
};

/** A single blog post card — abstract gradient cover + meta + title. */
export function ArticleCard({ article }: { article: ArticleCardData }) {
  const href = article.slug ? `/blog/${article.slug}` : "/blog";
  return (
    <Link className="post-card" href={href}>
      <div className={cn("post-art", `art-${article.artVariant || "a"}`, article.artGrid && "art-grid")} />
      <div className="meta">
        {article.category?.title ? <span>{article.category.title}</span> : null}
        <span>{formatDate(article.publishedAt)}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
    </Link>
  );
}

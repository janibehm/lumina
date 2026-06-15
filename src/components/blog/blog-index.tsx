"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/styles";
import { formatDate } from "@/lib/format";
import { Reveal } from "@/components/blocks/reveal";
import { ArticleCard, type ArticleCardData } from "@/components/blocks/shared/article-card";

type Filter = { label: string; value: string };

const FILTERS: Filter[] = [
  { label: "All", value: "all" },
  { label: "Engineering", value: "engineering" },
  { label: "Product", value: "product" },
  { label: "Company", value: "company" },
];

export function BlogIndex({ articles }: { articles: ArticleCardData[] }) {
  const [active, setActive] = useState("all");

  const filtered = useMemo(() => {
    if (active === "all") return articles;
    return articles.filter((a) => a.category?.slug === active);
  }, [active, articles]);

  const [featured, ...rest] = filtered;

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter by category">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={cn(active === filter.value && "active")}
            onClick={() => setActive(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {featured ? (
        <Reveal>
          <Link className="featured" href={featured.slug ? `/blog/${featured.slug}` : "/blog"}>
            <div className={cn("post-art", `art-${featured.artVariant || "a"}`, featured.artGrid && "art-grid")} />
            <div>
              <div className="meta">
                {featured.category?.title ? <span>{featured.category.title}</span> : null}
                <span>{formatDate(featured.publishedAt)}</span>
              </div>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
            </div>
          </Link>
        </Reveal>
      ) : null}

      <div className="post-grid">
        {rest.map((article) => (
          <ArticleCard key={article._id || article.slug} article={article} />
        ))}
      </div>
    </>
  );
}

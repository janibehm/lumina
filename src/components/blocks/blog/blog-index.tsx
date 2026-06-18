"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/styles";
import { formatDate } from "@/lib/format";
import { Reveal } from "../reveal";
import { ArticleCard, type ArticleCardData } from "../shared/article-card";
import styles from "./blog-index.module.css";

type Filter = { label: string; value: string };

const FILTERS: Filter[] = [
  { label: "All", value: "all" },
  { label: "Engineering", value: "engineering" },
  { label: "Product", value: "product" },
  { label: "Company", value: "company" },
];

export type BlogIndexBlockProps = {
  heading?: string;
  lead?: string;
  articles?: ArticleCardData[];
};

/**
 * Blog index — page intro, category filter, featured post, and a grid of
 * the rest. Client component (filter state). The card chrome reuses the
 * shared <ArticleCard> (.post-card / .art-* stay global); the index-only
 * layout (.blogHero / .filterRow / .featured / .postGrid) is scoped here.
 */
export default function BlogIndexBlock({ heading, lead, articles = [] }: BlogIndexBlockProps) {
  const [active, setActive] = useState("all");

  const filtered = useMemo(() => {
    if (active === "all") return articles;
    return articles.filter((a) => a.category?.slug === active);
  }, [active, articles]);

  const [featured, ...rest] = filtered;

  return (
    <section className={styles.blogHero}>
      <div className="container">
        {heading ? (
          <Reveal as="h1" className="t-1">
            {heading}
          </Reveal>
        ) : null}
        {lead ? (
          <p className="lead" style={{ marginTop: 14, marginBottom: 40 }}>
            {lead}
          </p>
        ) : null}

        {articles.length === 0 ? (
          <p className="muted">No posts yet. Add articles in the Studio to populate the blog.</p>
        ) : (
          <>
            <div className={styles.filterRow} role="group" aria-label="Filter by category">
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className={cn(active === filter.value && styles.active)}
                  onClick={() => setActive(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {featured ? (
              <Reveal>
                <Link className={styles.featured} href={featured.slug ? `/blog/${featured.slug}` : "/blog"}>
                  <div className={cn("post-art", `art-${featured.artVariant || "a"}`, featured.artGrid && "art-grid")} />
                  <div>
                    <div className={styles.meta}>
                      {featured.category?.title ? <span>{featured.category.title}</span> : null}
                      <span>{formatDate(featured.publishedAt)}</span>
                    </div>
                    <h2>{featured.title}</h2>
                    <p>{featured.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ) : null}

            <div className={styles.postGrid}>
              {rest.map((article) => (
                <ArticleCard key={article._id || article.slug} article={article} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

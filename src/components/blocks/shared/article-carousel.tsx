"use client";

import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "../reveal";
import { Heading } from "../_ui";
import { ArticleCard, type ArticleCardData } from "./article-card";

export type ArticleCarouselBlockProps = {
  heading?: string;
  headingLevel?: string;
  viewAllLabel?: string;
  viewAllHref?: string;
  limit?: number;
  items?: ArticleCardData[];
};

export default function ArticleCarouselBlock({
  heading,
  headingLevel,
  viewAllLabel = "All posts",
  viewAllHref = "/blog",
  limit = 6,
  items = [],
}: ArticleCarouselBlockProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cards = items.slice(0, limit);
  if (!cards.length) return null;

  function scrollBy(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * (track.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <section className="section">
      <div className="container carousel">
        <div className="car-head">
          <Reveal>
            <Heading level={headingLevel} className="t-2">
              {heading}
            </Heading>
          </Reveal>
          <div className="car-nav">
            <button className="car-btn" type="button" onClick={() => scrollBy(-1)} aria-label="Previous">
              ←
            </button>
            <button className="car-btn" type="button" onClick={() => scrollBy(1)} aria-label="Next">
              →
            </button>
            <Link className="link-arrow" href={viewAllHref} style={{ marginLeft: 12, alignSelf: "center" }}>
              {viewAllLabel}
            </Link>
          </div>
        </div>
        <div className="car-track" ref={trackRef}>
          {cards.map((article) => (
            <ArticleCard key={article._id || article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

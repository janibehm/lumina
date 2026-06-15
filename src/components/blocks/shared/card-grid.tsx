import Link from "next/link";
import { Reveal } from "../reveal";
import { Heading } from "../_ui";

type Card = { title?: string; body?: string; href?: string; badge?: string };

export type CardGridBlockProps = {
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  lead?: string;
  columns?: number;
  cards?: Card[];
};

export default function CardGridBlock({ eyebrow, heading, headingLevel, lead, columns = 4, cards = [] }: CardGridBlockProps) {
  const gridClass = columns === 2 ? "grid-2" : columns === 3 ? "grid-3" : "grid-4";
  return (
    <section className="section">
      <div className="container">
        {(heading || lead) && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {heading ? (
              <Reveal>
                <Heading level={headingLevel} className="t-1">
                  {heading}
                </Heading>
              </Reveal>
            ) : null}
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        )}
        <div className={gridClass}>
          {cards.map((card, i) => {
            const inner = (
              <>
                {card.badge ? <span className="pill acc" style={{ marginBottom: 12 }}>{card.badge}</span> : null}
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </>
            );
            return card.href ? (
              <Reveal as="div" key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4}>
                <Link className="card" href={card.href}>
                  {inner}
                </Link>
              </Reveal>
            ) : (
              <Reveal as="div" key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className="card">
                {inner}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

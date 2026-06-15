import { cn } from "@/lib/styles";
import { Reveal } from "./reveal";

type Q = { quote?: string; author?: string; role?: string };

export type QuoteWallBlockProps = {
  eyebrow?: string;
  heading?: string;
  columns?: number;
  quotes?: Q[];
};

export default function QuoteWallBlock({ eyebrow, heading, columns = 3, quotes = [] }: QuoteWallBlockProps) {
  return (
    <section className="section">
      <div className="container">
        {heading && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <Reveal as="h2" className="t-1">
              {heading}
            </Reveal>
          </div>
        )}
        <div className={cn(columns === 2 ? "grid-2" : "grid-3")}>
          {quotes.map((q, i) => (
            <Reveal as="div" key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className="card">
              <p style={{ color: "var(--text)", fontSize: 15.5, lineHeight: 1.5 }}>&ldquo;{q.quote}&rdquo;</p>
              <p className="caption" style={{ marginTop: 16 }}>
                <strong style={{ color: "var(--text-2)", fontWeight: 500 }}>{q.author}</strong>
                {q.role ? ` · ${q.role}` : ""}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

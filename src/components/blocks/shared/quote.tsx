import { Reveal } from "../reveal";

export type QuoteBlockProps = {
  quote?: string;
  author?: string;
  role?: string;
  metric?: string;
};

export default function QuoteBlock({ quote, author, role, metric }: QuoteBlockProps) {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="quote">
          <blockquote>&ldquo;{quote}&rdquo;</blockquote>
          {(author || role) && (
            <p className="attr">
              {author ? <strong>{author}</strong> : null}
              {author && role ? " · " : null}
              {role}
            </p>
          )}
          {metric ? <p className="metric">{metric}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}

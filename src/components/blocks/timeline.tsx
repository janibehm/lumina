import { Reveal } from "./reveal";

type Entry = { marker?: string; title?: string; body?: string };

export type TimelineBlockProps = {
  eyebrow?: string;
  heading?: string;
  entries?: Entry[];
};

export default function TimelineBlock({ eyebrow, heading, entries = [] }: TimelineBlockProps) {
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
        <div className="timeline">
          {entries.map((entry, i) => (
            <Reveal as="div" key={i} className="tl-entry">
              <div className="marker">{entry.marker}</div>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

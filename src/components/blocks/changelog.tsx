import { Reveal } from "./reveal";

type Entry = { version?: string; date?: string; items?: string[] };

export type ChangelogBlockProps = {
  anchor?: string;
  eyebrow?: string;
  heading?: string;
  entries?: Entry[];
};

export default function ChangelogBlock({ anchor, eyebrow, heading, entries = [] }: ChangelogBlockProps) {
  return (
    <section className="section" id={anchor}>
      <div className="container">
        {heading && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <Reveal as="h2" className="t-1">
              {heading}
            </Reveal>
          </div>
        )}
        <div>
          {entries.map((entry, i) => (
            <Reveal as="div" key={i} className="cl-entry">
              <div className="cl-meta">
                <div className="ver">{entry.version}</div>
                <div className="date">{entry.date}</div>
              </div>
              <ul>
                {(entry.items || []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

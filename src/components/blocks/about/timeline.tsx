import { Reveal } from "../reveal";
import styles from "./timeline.module.css";

type Entry = { marker?: string; title?: string; body?: string };

export type TimelineBlockProps = {
  eyebrow?: string;
  heading?: string;
  entries?: Entry[];
};

/**
 * Timeline — company milestones as year/content rows. About-only block;
 * styling lives in the co-located module (matches the lumina-claude
 * `.tl-row`: 140px dim year column, full-width borders).
 */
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
        <Reveal className={styles.timeline}>
          {entries.map((entry, i) => (
            <div key={i} className={styles.row}>
              <span className={styles.yr}>{entry.marker}</span>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

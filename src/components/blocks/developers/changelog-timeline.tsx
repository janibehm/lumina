import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./changelog-timeline.module.css";

type Entry = { date?: string; title?: string; body?: string; tag?: string; major?: boolean };

export type ChangelogTimelineBlockProps = {
  anchor?: string;
  heading?: string;
  entries?: Entry[];
};

/**
 * Changelog timeline — a vertical rail with dotted markers, distinct
 * from the shared `changelogBlock` (version + bullet-list rows). The
 * radically different visual treatment is why this is its own
 * developer-page block rather than a variant.
 */
export default function ChangelogTimelineBlock({ anchor, heading, entries = [] }: ChangelogTimelineBlockProps) {
  return (
    <section className="section" id={anchor}>
      <div className="container">
        {heading ? (
          <div className="sec-head">
            <Reveal as="h2" className="t-1">
              {heading}
            </Reveal>
          </div>
        ) : null}
        <Reveal className={styles.clog}>
          {entries.map((entry, i) => (
            <div key={i} className={cn(styles.item, entry.major && styles.major)}>
              <span className={styles.date}>{entry.date}</span>
              <h3>
                {entry.title}
                {entry.tag ? <span className={styles.tag}>{entry.tag}</span> : null}
              </h3>
              <p>{entry.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

import { Reveal } from "../reveal";
import styles from "./mission.module.css";

type Part = { text?: string; dim?: boolean };
type Paragraph = { parts?: Part[] };

export type MissionBlockProps = {
  paragraphs?: Paragraph[];
};

/**
 * Mission — a couple of oversized statement paragraphs with dimmed
 * emphasis runs. Not a hero (no eyebrow/heading/CTA), so it gets its own
 * block. Each paragraph is a list of text parts; `dim` parts render in the
 * muted colour, matching the lumina-claude reference.
 */
export default function MissionBlock({ paragraphs = [] }: MissionBlockProps) {
  return (
    <section className={styles.mission}>
      <div className="container">
        {paragraphs.map((p, i) => (
          <Reveal as="p" key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className={styles.line}>
            {(p.parts || []).map((part, j) =>
              part.dim ? (
                <span key={j} className={styles.dim}>
                  {part.text}
                </span>
              ) : (
                <span key={j}>{part.text}</span>
              ),
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

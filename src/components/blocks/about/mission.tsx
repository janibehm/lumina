import styles from "./mission.module.css";

type Part = { text?: string; dim?: boolean };
type Paragraph = { parts?: Part[] };

export type MissionBlockProps = {
  paragraphs?: Paragraph[];
};

/** Per-word grey→white stagger, in ms. */
const STEP = 55;

/**
 * Mission — a couple of oversized statement paragraphs with dimmed
 * emphasis runs. On load, the white (non-dim) words fill from grey to white
 * word-by-word; the `dim` parts stay grey throughout. Pure CSS animation
 * (per-word `animation-delay`), so it runs on page load and degrades to the
 * final state under `prefers-reduced-motion`.
 */
export default function MissionBlock({ paragraphs = [] }: MissionBlockProps) {
  // Running index across all paragraphs so the fill cascades continuously.
  let wordIndex = 0;

  return (
    <section className={styles.mission}>
      <div className="container">
        {paragraphs.map((p, i) => (
          <p key={i} className={styles.line}>
            {(p.parts || []).map((part, j) => {
              if (part.dim) {
                return (
                  <span key={j} className={styles.dim}>
                    {part.text}
                  </span>
                );
              }
              // Split into words while preserving the original whitespace.
              const tokens = (part.text || "").split(/(\s+)/);
              return (
                <span key={j}>
                  {tokens.map((token, k) => {
                    if (token === "" || /^\s+$/.test(token)) return token;
                    const delay = wordIndex++ * STEP;
                    return (
                      <span key={k} className={styles.word} style={{ animationDelay: `${delay}ms` }}>
                        {token}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </p>
        ))}
      </div>
    </section>
  );
}

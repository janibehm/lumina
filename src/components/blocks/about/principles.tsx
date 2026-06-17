import { Reveal } from "../reveal";
import styles from "./principles.module.css";

type Item = { no?: string; title?: string; body?: string };

export type PrinciplesBlockProps = {
  items?: Item[];
};

/**
 * Principles — a row of numbered, borderless columns (mono accent number,
 * heading, body). Distinct from the shared bordered `cardGridBlock`, so it
 * gets its own block + module.
 */
export default function PrinciplesBlock({ items = [] }: PrinciplesBlockProps) {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.principles}>
          {items.map((item, i) => (
            <Reveal key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className={styles.principle}>
              {item.no ? <span className={styles.no}>{item.no}</span> : null}
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

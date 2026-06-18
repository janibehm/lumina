import { Reveal } from "../reveal";
import { CountUp } from "./count-up";
import styles from "./stats.module.css";

type StatItem = { value?: string; unit?: string; label?: string };

export type StatsBlockProps = { items?: StatItem[] };

export default function StatsBlock({ items = [] }: StatsBlockProps) {
  if (!items.length) return null;
  return (
    <section className="section">
      <div className="container">
        <Reveal className={styles.numbers}>
          {items.map((item, i) => (
            <div key={i}>
              <div className={styles.fig}>
                <CountUp value={item.value} />
                {item.unit ? <sub>{item.unit}</sub> : null}
              </div>
              <div className={styles.lbl}>{item.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

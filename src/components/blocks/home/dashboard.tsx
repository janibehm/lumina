import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import { Heading } from "../_ui";
import styles from "./dashboard.module.css";

type Card = { label?: string; value?: string };
type Row = { id?: string; label?: string; status?: string; statusOk?: boolean; amount?: string };

export type DashboardBlockProps = {
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  lead?: string;
  navItems?: string[];
  cards?: Card[];
  chart?: number[];
  rows?: Row[];
};

export default function DashboardBlock({
  eyebrow,
  heading,
  headingLevel,
  lead,
  navItems = [],
  cards = [],
  chart = [],
  rows = [],
}: DashboardBlockProps) {
  return (
    <section className="section">
      <div className="container">
        {(heading || lead) && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {heading ? (
              <Reveal>
                <Heading level={headingLevel} className="t-1">
                  {heading}
                </Heading>
              </Reveal>
            ) : null}
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        )}
        <Reveal className="fade-frame soft">
          <div className={cn(styles.dash, "mock")} aria-label="Lumina dashboard preview">
            <div className={styles.dashSide}>
              <div className={styles.dlogo}>
                <i />
                Lumina
              </div>
              {navItems.map((item, i) => (
                <span key={item} className={cn(i === 0 && styles.on)}>
                  {item}
                </span>
              ))}
            </div>
            <div className={styles.dashMain}>
              <div className={styles.dashCards}>
                {cards.map((card) => (
                  <div className={styles.dashCard} key={card.label}>
                    <div className={styles.k}>{card.label}</div>
                    <div className={styles.v}>{card.value}</div>
                  </div>
                ))}
              </div>
              {chart.length ? (
                <div className={styles.dashChart} aria-hidden="true">
                  {chart.map((h, i) => (
                    <i key={i} className={cn(i === chart.length - 1 && styles.acc)} style={{ height: `${h}%` }} />
                  ))}
                </div>
              ) : null}
              <table className={styles.dashTable}>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td>{row.id}</td>
                      <td>{row.label}</td>
                      <td className={cn(row.statusOk && styles.ok)}>{row.status}</td>
                      <td>{row.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

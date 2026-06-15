import { cn } from "@/lib/styles";
import { Reveal } from "./reveal";
import { Heading } from "./_ui";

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
          <div className="dash mock" aria-label="Lumina dashboard preview">
            <div className="dash-side">
              <div className="dlogo">
                <i />
                Lumina
              </div>
              {navItems.map((item, i) => (
                <span key={item} className={cn(i === 0 && "on")}>
                  {item}
                </span>
              ))}
            </div>
            <div className="dash-main">
              <div className="dash-cards">
                {cards.map((card) => (
                  <div className="dash-card" key={card.label}>
                    <div className="k">{card.label}</div>
                    <div className="v">{card.value}</div>
                  </div>
                ))}
              </div>
              {chart.length ? (
                <div className="dash-chart" aria-hidden="true">
                  {chart.map((h, i) => (
                    <i key={i} className={cn(i === chart.length - 1 && "acc")} style={{ height: `${h}%` }} />
                  ))}
                </div>
              ) : null}
              <table className="dash-table">
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td>{row.id}</td>
                      <td>{row.label}</td>
                      <td className={cn(row.statusOk && "ok")}>{row.status}</td>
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

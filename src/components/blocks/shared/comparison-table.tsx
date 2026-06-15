import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";

type Row = { cells?: string[] };

export type ComparisonTableBlockProps = {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  variant?: "matrix" | "rates";
  columns?: string[];
  rows?: Row[];
};

function Cell({ value }: { value?: string }) {
  if (value === "yes") return <span className="y">✓</span>;
  if (value === "no") return <span className="n">—</span>;
  return <>{value}</>;
}

export default function ComparisonTableBlock({ eyebrow, heading, lead, variant = "matrix", columns = [], rows = [] }: ComparisonTableBlockProps) {
  return (
    <section className="section">
      <div className="container">
        {(heading || lead) && (
          <div className="sec-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {heading ? (
              <Reveal as="h2" className="t-1">
                {heading}
              </Reveal>
            ) : null}
            {lead ? <p className="lead">{lead}</p> : null}
          </div>
        )}
        <Reveal>
          <table className={cn("table", variant === "matrix" && "matrix", variant === "rates" && "rates")}>
            {columns.length ? (
              <thead>
                <tr>
                  {columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  {(row.cells || []).map((cell, j) => (
                    <td key={j} className={variant === "rates" && j > 0 ? "num" : undefined}>
                      <Cell value={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

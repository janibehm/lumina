import { Reveal } from "../reveal";

type StatItem = { value?: string; unit?: string; label?: string };

export type StatsBlockProps = { items?: StatItem[] };

export default function StatsBlock({ items = [] }: StatsBlockProps) {
  if (!items.length) return null;
  return (
    <section className="section">
      <div className="container">
        <Reveal className="numbers">
          {items.map((item, i) => (
            <div key={i}>
              <div className="fig">
                {item.value}
                {item.unit ? <sub>{item.unit}</sub> : null}
              </div>
              <div className="lbl">{item.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

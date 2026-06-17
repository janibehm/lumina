import { Reveal } from "../reveal";
import { CodeWindow } from "../_ui";
import styles from "./quickstart.module.css";

type Step = { num?: string; label?: string; filename?: string; code?: string };

export type QuickstartBlockProps = {
  anchor?: string;
  heading?: string;
  steps?: Step[];
};

/**
 * Quickstart — a row of equal-height code windows, each topped by a
 * numbered step label. The shared `stepsBlock` only renders title/body
 * prose, so this needs its own grid + code-window layout. The window
 * chrome reuses the global `<CodeWindow>` primitive; the grid and step
 * label are block-private.
 */
export default function QuickstartBlock({ anchor, heading, steps = [] }: QuickstartBlockProps) {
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
        <div className={styles.grid}>
          {steps.map((step, i) => (
            <Reveal key={i} delay={(i % 4) as 0 | 1 | 2 | 3} className={styles.step}>
              <div className={styles.stepname}>
                {step.num ? <b>{step.num}</b> : null} {step.label}
              </div>
              <CodeWindow filename={step.filename} code={step.code} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

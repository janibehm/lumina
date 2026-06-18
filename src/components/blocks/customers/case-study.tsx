import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./case-study.module.css";

export type CaseStudyBlockProps = {
  logo?: string;
  /** Mono tagline, e.g. "marketplace · furniture · 11 countries". */
  problem?: string;
  heading?: string;
  body?: string;
  quote?: string;
  attribution?: string;
  /** Headline number, e.g. "−83" or "€2.1M". */
  statValue?: string;
  /** Superscript unit, e.g. "%", "s", "/yr". */
  statUnit?: string;
  statLabel?: string;
  /** Place the stat card on the left so consecutive cases alternate. */
  flip?: boolean;
};

/**
 * Customer case study — a narrative column (logo, problem, quote,
 * attribution) beside a headline-stat card. The shared `featureSplitBlock`
 * has no equivalent for the logo/quote/stat treatment, so this is its own
 * block. `flip` genuinely swaps the columns so a stack of cases alternates
 * (the original markup's flip was self-cancelling — improved here).
 */
export default function CaseStudyBlock({
  logo,
  problem,
  heading,
  body,
  quote,
  attribution,
  statValue,
  statUnit,
  statLabel,
  flip = false,
}: CaseStudyBlockProps) {
  return (
    <section className={styles.case}>
      <div className="container">
        <div className={cn(styles.grid, flip && styles.flip)}>
          <Reveal className={styles.body}>
            {logo ? (
              <div className={styles.clogo}>
                <i />
                {logo}
              </div>
            ) : null}
            {problem ? <div className={styles.problem}>{problem}</div> : null}
            {heading ? <h2 className={styles.heading}>{heading}</h2> : null}
            {body ? <p className={cn("muted", styles.bodyText)}>{body}</p> : null}
            {quote ? <p className={styles.quote}>{quote}</p> : null}
            {attribution ? <p className={styles.attr}>{attribution}</p> : null}
          </Reveal>

          <Reveal delay={1} className={styles.statWrap}>
            <div className={styles.stat}>
              <div className={styles.big}>
                {statValue}
                {statUnit ? <small>{statUnit}</small> : null}
              </div>
              <div className={styles.lbl}>{statLabel}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

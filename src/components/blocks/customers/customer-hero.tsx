import { Reveal } from "../reveal";
import styles from "./customer-hero.module.css";

export type CustomerHeroBlockProps = {
  heading?: string;
  lead?: string;
  /** Bold accent fragment of the aggregate line, e.g. "€4.2B". */
  aggHighlight?: string;
  /** Remainder of the aggregate line. */
  aggText?: string;
};

/**
 * Customers hero — opener with an aggregate mono stat line instead of a
 * button row. Distinct enough from the shared marketing hero to warrant
 * its own block; only the section chrome + `.agg` line are block-private
 * (the heading/lead reuse the global `.t-display` / `.lead` primitives).
 */
export default function CustomerHeroBlock({ heading, lead, aggHighlight, aggText }: CustomerHeroBlockProps) {
  return (
    <section className={styles.custHero}>
      <div className="container">
        <Reveal as="h1" className="t-display">
          {heading}
        </Reveal>
        {lead ? (
          <Reveal as="p" className="lead" delay={1} style={{ marginTop: 20 }}>
            {lead}
          </Reveal>
        ) : null}
        {aggHighlight || aggText ? (
          <Reveal as="p" className={styles.agg} delay={2}>
            {aggHighlight ? <b>{aggHighlight}</b> : null} {aggText}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

import { Reveal } from "../reveal";
import { CopyButton } from "../copy-button";
import styles from "./dev-hero.module.css";

export type DevHeroBlockProps = {
  heading?: string;
  lead?: string;
  /** Install command shown in the mono pill, e.g. "npm install @lumina/node". */
  install?: string;
};

/**
 * Developer hero — the code-first opener. Distinct enough from the
 * shared marketing hero (no media, no button row, an install pill with
 * a copy action) to warrant its own block. Only the section chrome is
 * block-private (`dev-hero.module.css`); the heading, lead, and install
 * pill reuse the global `.t-display` / `.lead` / `.install` primitives.
 */
export default function DevHeroBlock({ heading, lead, install }: DevHeroBlockProps) {
  return (
    <section className={styles.devHero}>
      <div className="container">
        <Reveal as="h1" className="t-display">
          {heading}
        </Reveal>
        {lead ? (
          <Reveal as="p" className="lead" delay={1} style={{ marginTop: 20 }}>
            {lead}
          </Reveal>
        ) : null}
        {install ? (
          <Reveal className="install" delay={2}>
            <span>
              <span className="dollar">$</span> {install}
            </span>
            <CopyButton value={install} />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

import Link from "next/link";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./security.module.css";

type Badge = { label?: string; sub?: string };

export type SecurityBlockProps = {
  anchor?: string;
  heading?: string;
  badges?: Badge[];
  body?: string;
  footnotePrefix?: string;
  linkLabel?: string;
  linkHref?: string;
};

/**
 * Security & compliance — a two-column block with certification badge
 * boxes beside a prose column. Distinct from the shared `featureSplitBlock`
 * (which renders bullets, not badge tiles), so it gets its own block.
 */
export default function SecurityBlock({
  anchor,
  heading,
  badges = [],
  body,
  footnotePrefix,
  linkLabel,
  linkHref,
}: SecurityBlockProps) {
  return (
    <section className="section" id={anchor}>
      <div className="container">
        <div className={styles.secBlock}>
          <Reveal>
            {heading ? <h2 className="t-1">{heading}</h2> : null}
            {badges.length ? (
              <div className={styles.badges}>
                {badges.map((b, i) => (
                  <div className={styles.badge} key={i}>
                    <b>{b.label}</b>
                    <span>{b.sub}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={1}>
            {body ? <p className={cn("muted", styles.body)}>{body}</p> : null}
            {footnotePrefix || linkLabel ? (
              <p className={cn("small", "faint", styles.footnote)}>
                {footnotePrefix ? `${footnotePrefix} ` : ""}
                {linkLabel ? (
                  <Link className="link-accent" href={linkHref || "/contact"}>
                    {linkLabel}
                  </Link>
                ) : null}
              </p>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

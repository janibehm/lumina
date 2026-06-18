import Link from "next/link";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./tiers.module.css";

type Tier = {
  name?: string;
  badge?: string;
  description?: string;
  rate?: string;
  rateSuffix?: string;
  sub?: string;
  features?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  ctaPrimary?: boolean;
  featured?: boolean;
};

export type PricingTiersBlockProps = {
  eyebrow?: string;
  heading?: string;
  lead?: string;
  variant?: "display" | "h1";
  tiers?: Tier[];
};

export default function PricingTiersBlock({ eyebrow, heading, lead, variant = "display", tiers = [] }: PricingTiersBlockProps) {
  return (
    <section className={styles.priceHero}>
      <div className="container">
        <div className="sec-head">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          {heading ? (
            <Reveal as="h1" className={variant === "display" ? "t-display" : "t-1"}>
              {heading}
            </Reveal>
          ) : null}
          {lead ? (
            <p className="lead" style={{ marginTop: 20 }}>
              {lead}
            </p>
          ) : null}
        </div>
        <div className={styles.tiers}>
          {tiers.map((tier, i) => (
            <Reveal as="div" key={i} delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4} className={cn(styles.tier, tier.featured && styles.hot)}>
              <div className={styles.tname}>
                {tier.name}
                {tier.badge ? <span className="pill acc">{tier.badge}</span> : null}
              </div>
              {tier.description ? <p className={styles.tdesc}>{tier.description}</p> : null}
              <div className={styles.trate}>
                {tier.rate}
                {tier.rateSuffix ? <small> {tier.rateSuffix}</small> : null}
              </div>
              {tier.sub ? <div className={styles.tsub}>{tier.sub}</div> : null}
              <ul>
                {(tier.features || []).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {tier.ctaLabel ? (
                <Link className={cn("btn", tier.ctaPrimary ? "btn-primary" : "btn-ghost")} href={tier.ctaHref || "/contact"}>
                  {tier.ctaLabel}
                </Link>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

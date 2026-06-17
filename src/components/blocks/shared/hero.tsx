import Link from "next/link";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import { HeroCanvas } from "./hero-canvas";
import { TesseractField } from "./tesseract-field";
import styles from "./hero.module.css";

type Cta = { label?: string; href?: string };
type TickerItem = { id?: string; amount?: string; latency?: string };

export type HeroBlockProps = {
  variant?: "ticker" | "plain" | "tesseract";
  align?: "left" | "center";
  eyebrow?: string;
  heading?: string;
  lead?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  ticker?: TickerItem[];
};

function Actions({ primaryCta, secondaryCta }: { primaryCta?: Cta; secondaryCta?: Cta }) {
  if (!primaryCta?.label && !secondaryCta?.label) return null;
  return (
    <div className="hero-actions">
      {primaryCta?.label ? (
        <Link className="btn btn-primary" href={primaryCta.href || "#"}>
          {primaryCta.label}
        </Link>
      ) : null}
      {secondaryCta?.label ? (
        <Link className="btn btn-ghost" href={secondaryCta.href || "#"}>
          {secondaryCta.label}
        </Link>
      ) : null}
    </div>
  );
}

export default function HeroBlock({
  variant = "plain",
  align = "center",
  eyebrow,
  heading,
  lead,
  primaryCta,
  secondaryCta,
  ticker = [],
}: HeroBlockProps) {
  if (variant === "ticker") {
    const items = ticker.length ? [...ticker, ...ticker] : [];
    return (
      <section className={styles.hero}>
        <HeroCanvas className={styles.heroCanvas} />
        <div className={cn("container", styles.heroInner)}>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <Reveal as="h1" className="t-display">
            {heading}
          </Reveal>
          {lead ? (
            <Reveal as="p" className="lead" delay={1}>
              {lead}
            </Reveal>
          ) : null}
          <Reveal delay={2}>
            <Actions primaryCta={primaryCta} secondaryCta={secondaryCta} />
          </Reveal>
        </div>
        {items.length ? (
          <div className={cn(styles.ticker, "marquee marquee-fade")} aria-hidden="true">
            <div className="marquee-track">
              {items.map((t, i) => (
                <span className={styles.txn} key={`${t.id}-${i}`}>
                  <span>{t.id}</span>
                  <span className={styles.amt}>{t.amount}</span>
                  <span>{t.latency}</span>
                  <span className={styles.ok}>✓</span>
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    );
  }

  if (variant === "tesseract") {
    return (
      <section className={cn("section tight", styles.heroTess)}>
        <div className={styles.heroTessBg}>
          <TesseractField className={styles.tesseractField} />
        </div>
        <div className="container">
          <div className={cn("sec-head", styles.heroTessHead)}>
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <Reveal as="h1" className="t-display">
              {heading}
            </Reveal>
            {lead ? (
              <Reveal as="p" className="lead" delay={1} style={{ marginTop: 24 }}>
                {lead}
              </Reveal>
            ) : null}
            {primaryCta?.label || secondaryCta?.label ? (
              <Reveal delay={2} style={{ marginTop: 28 }}>
                <Actions primaryCta={primaryCta} secondaryCta={secondaryCta} />
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className={cn("container hero-plain", align === "center" && "center")}>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <Reveal as="h1" className="t-display">
          {heading}
        </Reveal>
        {lead ? (
          <Reveal as="p" className="lead" delay={1} style={{ marginTop: 16 }}>
            {lead}
          </Reveal>
        ) : null}
        <Reveal delay={2} style={{ marginTop: 28 }}>
          <Actions primaryCta={primaryCta} secondaryCta={secondaryCta} />
        </Reveal>
      </div>
    </section>
  );
}

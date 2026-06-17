import Link from "next/link";
import { Reveal } from "../reveal";

type Cta = { label?: string; href?: string };

export type CtaBlockProps = {
  heading?: string;
  lead?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  compliance?: string[];
  /** Render an email signup form instead of the button row. */
  newsletter?: boolean;
};

export default function CtaBlock({ heading, lead, primaryCta, secondaryCta, compliance = [], newsletter = false }: CtaBlockProps) {
  return (
    <section className="cta-block">
      <div className="container">
        <Reveal as="h2">{heading}</Reveal>
        {lead ? (
          <Reveal as="p" className="lead" delay={1} style={{ maxWidth: "42ch" }}>
            {lead}
          </Reveal>
        ) : null}
        <Reveal className="cta-actions" delay={2}>
          {newsletter ? (
            <form className="newsletter" style={{ maxWidth: 380 }} action="#">
              <input type="email" placeholder="you@company.com" aria-label="Email" />
              <button className="btn btn-primary btn-sm" type="submit">
                Subscribe
              </button>
            </form>
          ) : (
            <>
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
            </>
          )}
        </Reveal>
        {compliance.length ? (
          <Reveal className="compliance" delay={3}>
            {compliance.map((c) => (
              <span key={c}>
                <i />
                {c}
              </span>
            ))}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

import Link from "next/link";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import { Heading, CodeWindow } from "../_ui";
import { CopyButton } from "../copy-button";

type Cta = { label?: string; href?: string; accent?: boolean };

export type FeatureSplitBlockProps = {
  anchor?: string;
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  body?: string;
  bullets?: string[];
  installCommand?: string;
  cta?: Cta;
  flip?: boolean;
  mediaKind?: "code" | "none";
  codeFilename?: string;
  codeBadge?: string;
  code?: string;
  pills?: string[];
};

export default function FeatureSplitBlock({
  anchor,
  eyebrow,
  heading,
  headingLevel,
  body,
  bullets = [],
  installCommand,
  cta,
  flip = false,
  mediaKind = "code",
  codeFilename,
  codeBadge,
  code,
  pills = [],
}: FeatureSplitBlockProps) {
  const prose = (
    <Reveal key="prose">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Heading level={headingLevel} className="t-1">
        {heading}
      </Heading>
      {body ? (
        <p className="lead" style={{ marginTop: 16 }}>
          {body}
        </p>
      ) : null}
      {bullets.length ? (
        <ul style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
          {bullets.map((b) => (
            <li key={b} className="muted" style={{ display: "flex", gap: 10 }}>
              <span className="link-accent" aria-hidden="true">
                —
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {installCommand ? (
        <div className="install">
          <span>
            <span className="dollar">$</span> {installCommand}
          </span>
          <CopyButton value={installCommand} />
        </div>
      ) : null}
      {cta?.label ? (
        <div style={{ marginTop: installCommand ? 0 : 24 }}>
          <Link className={cn("link-arrow", cta.accent && "link-accent")} href={cta.href || "#"}>
            {cta.label}
          </Link>
        </div>
      ) : null}
    </Reveal>
  );

  const media =
    mediaKind === "code" && code ? (
      <Reveal key="media" delay={1}>
        <CodeWindow filename={codeFilename} badge={codeBadge} code={code} />
        {pills.length ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
            {pills.map((p) => (
              <span className="pill" key={p}>
                {p}
              </span>
            ))}
          </div>
        ) : null}
      </Reveal>
    ) : pills.length ? (
      <Reveal key="media" delay={1}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {pills.map((p) => (
            <span className="pill" key={p}>
              {p}
            </span>
          ))}
        </div>
      </Reveal>
    ) : null;

  return (
    <section className="section" id={anchor}>
      <div className="container">
        <div className="devgrid">{flip ? [media, prose] : [prose, media]}</div>
      </div>
    </section>
  );
}

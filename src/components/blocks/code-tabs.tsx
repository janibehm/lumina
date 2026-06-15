"use client";

import { useState } from "react";
import { cn } from "@/lib/styles";
import { Reveal } from "./reveal";
import { Heading, CodeWindow } from "./_ui";

type Tab = { label?: string; filename?: string; badge?: string; code?: string };

export type CodeTabsBlockProps = {
  anchor?: string;
  eyebrow?: string;
  heading?: string;
  headingLevel?: string;
  lead?: string;
  bullets?: string[];
  flip?: boolean;
  tabs?: Tab[];
};

export default function CodeTabsBlock({ anchor, eyebrow, heading, headingLevel, lead, bullets = [], flip = false, tabs = [] }: CodeTabsBlockProps) {
  const [active, setActive] = useState(0);
  const current = tabs[active] ?? tabs[0];

  const prose = (
    <Reveal key="prose">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Heading level={headingLevel} className="t-1">
        {heading}
      </Heading>
      {lead ? (
        <p className="lead" style={{ marginTop: 16 }}>
          {lead}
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
    </Reveal>
  );

  const media = (
    <Reveal key="media" delay={1}>
      {tabs.length > 1 ? (
        <div className="tabs" style={{ marginBottom: 12 }}>
          {tabs.map((tab, i) => (
            <button key={tab.label} type="button" className={cn(active === i && "active")} onClick={() => setActive(i)}>
              {tab.label}
            </button>
          ))}
        </div>
      ) : null}
      <CodeWindow filename={current?.filename} badge={current?.badge} code={current?.code} />
    </Reveal>
  );

  return (
    <section className="section" id={anchor}>
      <div className="container">
        <div className="codetabs-grid">{flip ? [media, prose] : [prose, media]}</div>
      </div>
    </section>
  );
}

import { createElement, type ReactNode } from "react";
import { cn } from "@/lib/styles";
import { getHeadingLevel, type HeadingLevel } from "./heading-level";

/** Renders a heading at the schema-chosen level with a Lumina type class. */
export function Heading({
  level,
  fallback = "h2",
  className,
  children,
}: {
  level?: string;
  fallback?: HeadingLevel;
  className?: string;
  children: ReactNode;
}) {
  return createElement(getHeadingLevel(level, fallback), { className }, children);
}

export type BadgeTone = "default" | "ok" | "accent";

function pillClass(tone: BadgeTone | undefined) {
  return cn("pill", tone === "ok" && "ok", tone === "accent" && "acc");
}

/** A code window with a titled head and a monospace body. */
export function CodeWindow({
  filename,
  badge,
  badgeTone,
  code,
}: {
  filename?: string;
  badge?: string;
  badgeTone?: BadgeTone;
  code?: string;
}) {
  return (
    <div className="code-win">
      <div className="code-head">
        <span className="fname">{filename}</span>
        {badge ? <span className={pillClass(badgeTone)}>{badge}</span> : null}
      </div>
      <pre className="code-body">
        <code>{code}</code>
      </pre>
    </div>
  );
}

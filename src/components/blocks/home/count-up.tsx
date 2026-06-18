"use client";

import { useEffect, useRef } from "react";

type Parsed = { target: number; decimals: number; prefix: string; suffix: string };

/** Pull a number out of a stat string (e.g. "99.99", "€1,284"), keeping any
 *  non-numeric prefix/suffix and the original decimal precision. */
function parse(value: string): Parsed | null {
  const match = value.match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const numStr = match[2].replace(/,/g, "");
  const target = Number.parseFloat(numStr);
  if (Number.isNaN(target)) return null;
  const dot = numStr.indexOf(".");
  const decimals = dot === -1 ? 0 : numStr.length - dot - 1;
  return { target, decimals, prefix: match[1], suffix: match[3] };
}

function format(n: number, decimals: number) {
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/**
 * Rolls a numeric stat from 0 to its target when scrolled into view. SSR
 * renders the final value (so no-JS / pre-hydration shows the real number),
 * then the effect resets to 0 and counts up; honours reduced-motion.
 * Non-numeric values render unchanged.
 */
export function CountUp({
  value,
  className,
  duration = 1200,
}: {
  value?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const parsed = value ? parse(value) : null;
    if (!el || !parsed) return;
    const { target, decimals, prefix, suffix } = parsed;
    const render = (n: number) => {
      el.textContent = `${prefix}${format(n, decimals)}${suffix}`;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      render(target);
      return;
    }

    render(0);
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          render(target * easeOut(t));
          if (t < 1) raf = requestAnimationFrame(step);
          else render(target);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  const parsed = value ? parse(value) : null;
  if (!parsed) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {`${parsed.prefix}${format(parsed.target, parsed.decimals)}${parsed.suffix}`}
    </span>
  );
}

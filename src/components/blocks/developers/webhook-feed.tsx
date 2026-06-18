"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./webhook-feed.module.css";

export type WebhookFeedBlockProps = {
  anchor?: string;
  eyebrow?: string;
  heading?: string;
  lead?: string;
  bullets?: string[];
};

/* Decorative sample stream — presentational, like the product-page mocks. */
const EVENTS: ReadonlyArray<readonly [string, string, boolean]> = [
  ["charge.authorized", "ch_", false],
  ["charge.settled", "ch_", false],
  ["payout.sent", "po_", false],
  ["charge.reconciled", "ch_", true],
  ["fx.quote.filled", "fx_", true],
  ["payout.delivered", "po_", false],
  ["charge.created", "ch_", false],
  ["balance.updated", "acct_", true],
];

const ID_CHARS = "abcdefghjkmnpqrstuvwxyz23456789";

type Row = { key: number; ev: string; id: string; ts: string; acc: boolean; enter: boolean };

function randomId(prefix: string): string {
  let s = prefix;
  for (let i = 0; i < 6; i++) s += ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)];
  return s;
}

function clock(): string {
  const d = new Date();
  const p = (n: number) => (n < 10 ? "0" : "") + n;
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

function makeRow(key: number, enter: boolean): Row {
  const [ev, prefix, acc] = EVENTS[Math.floor(Math.random() * EVENTS.length)];
  return { key, ev, id: randomId(prefix), ts: clock(), acc, enter };
}

/**
 * Webhooks section — copy + bullets beside a live event feed. The feed
 * seeds a few rows on mount, then prepends new ones on a randomised
 * interval (paused when the tab is hidden, disabled under reduced
 * motion). Client component because the feed animates; the static
 * resting state matches the lumina-claude reference.
 */
export default function WebhookFeedBlock({ anchor, eyebrow, heading, lead, bullets = [] }: WebhookFeedBlockProps) {
  const [rows, setRows] = useState<Row[]>([]);
  const keyRef = useRef(0);

  useEffect(() => {
    // Rows carry random ids + wall-clock timestamps, so they are
    // client-only — seeded after mount (deferred off the effect body) to
    // avoid an SSR/hydration mismatch.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout>;

    timer = setTimeout(() => {
      const seed: Row[] = [];
      for (let i = 0; i < 8; i++) seed.push(makeRow(keyRef.current++, false));
      setRows(seed);
      if (reduceMotion) return;

      const loop = () => {
        if (!document.hidden) {
          setRows((prev) => [makeRow(keyRef.current++, true), ...prev].slice(0, 9));
        }
        timer = setTimeout(loop, 1200 + Math.random() * 2200);
      };
      timer = setTimeout(loop, 1500);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="section" id={anchor}>
      <div className="container">
        <div className={styles.sync}>
          <div>
            <div className="sec-head" style={{ marginBottom: 24 }}>
              {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
              <Reveal as="h2" className="t-1">
                {heading}
              </Reveal>
              {lead ? <p className="lead">{lead}</p> : null}
            </div>
            <Reveal as="ul" className={styles.points}>
              {bullets.map((b) => (
                <li key={b}>
                  <span className={styles.bullet} aria-hidden="true">
                    ‣
                  </span>
                  {b}
                </li>
              ))}
            </Reveal>
          </div>

          <Reveal delay={1}>
            <div className={styles.feed} aria-label="Live event feed">
              <div className="code-head">
                <span className="fname">events · live</span>
                <span className="status-line">
                  <span className="dot" />
                  streaming
                </span>
              </div>
              <div className={styles.feedBody}>
                {rows.map((r) => (
                  <div key={r.key} className={cn(styles.feedRow, r.enter && styles.enter)}>
                    <span className={cn(styles.ind, r.acc && styles.acc)} />
                    <span className={styles.ev}>{r.ev}</span>
                    <span className={styles.id}>{r.id}</span>
                    <span className={styles.ts}>{r.ts}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

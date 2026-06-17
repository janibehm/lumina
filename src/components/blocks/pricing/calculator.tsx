"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/styles";
import { Reveal } from "../reveal";
import styles from "./calculator.module.css";

type Breakpoint = { upTo?: number; plan?: string; ratePct?: number };

export type PricingCalculatorBlockProps = {
  heading?: string;
  avgCharge?: number;
  minVolume?: number;
  maxVolume?: number;
  note?: string;
  breakpoints?: Breakpoint[];
};

const euro = (n: number) => `€${Math.round(n).toLocaleString("en-US")}`;

export default function PricingCalculatorBlock({
  heading = "What would you pay?",
  avgCharge = 48,
  minVolume = 10000,
  maxVolume = 10000000,
  note,
  breakpoints = [],
}: PricingCalculatorBlockProps) {
  const [t, setT] = useState(46);

  const { volume, plan, ratePct, txns, cost } = useMemo(() => {
    // Log scale between min and max so the slider feels even.
    const ratio = maxVolume / minVolume;
    const vol = minVolume * Math.pow(ratio, t / 100);
    const sorted = [...breakpoints].sort((a, b) => (a.upTo ?? 0) - (b.upTo ?? 0));
    const match = sorted.find((b) => vol <= (b.upTo ?? Infinity)) ?? sorted[sorted.length - 1];
    const rate = match?.ratePct ?? 1.6;
    return {
      volume: vol,
      plan: match?.plan ?? "Growth",
      ratePct: rate,
      txns: vol / avgCharge,
      cost: (vol * rate) / 100,
    };
  }, [t, avgCharge, minVolume, maxVolume, breakpoints]);

  return (
    <section className="section">
      <div className="container">
        <Reveal className={styles.calc}>
          <div>
            <h2 className="t-2">{heading}</h2>
            <div className={styles.vol}>
              {euro(volume)} <small>/ month</small>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
              aria-label="Monthly volume"
            />
            <div className="caption" style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
              <span>{euro(minVolume)}</span>
              <span>{euro(maxVolume)}</span>
            </div>
            {note ? (
              <p className="caption" style={{ marginTop: 22 }}>
                {note}
              </p>
            ) : null}
          </div>
          <div className={styles.calcOut}>
            <div className={styles.row}>
              <span className={styles.k}>Suggested plan</span>
              <span className={styles.planPill}>{plan}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.k}>Effective rate</span>
              <span className={styles.v}>{ratePct.toFixed(2)}%</span>
            </div>
            <div className={styles.row}>
              <span className={styles.k}>Charges / month</span>
              <span className={styles.v}>{Math.round(txns).toLocaleString("en-US")}</span>
            </div>
            <div className={cn(styles.row, styles.total)}>
              <span className={styles.k}>Monthly cost</span>
              <span className={styles.v}>{euro(cost)}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Reveal } from "./reveal";

type Breakpoint = { upTo?: number; plan?: string; ratePct?: number };

export type PricingCalculatorBlockProps = {
  heading?: string;
  avgCharge?: number;
  minVolume?: number;
  maxVolume?: number;
  note?: string;
  breakpoints?: Breakpoint[];
};

const euro = (n: number) =>
  `€${Math.round(n).toLocaleString("en-US")}`;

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
        <Reveal className="calc">
          <div>
            <h2 className="t-2">{heading}</h2>
            <div className="vol">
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
          <div className="calc-out">
            <div className="row">
              <span className="k">Suggested plan</span>
              <span className="plan-pill">{plan}</span>
            </div>
            <div className="row">
              <span className="k">Effective rate</span>
              <span className="v">{ratePct.toFixed(2)}%</span>
            </div>
            <div className="row">
              <span className="k">Charges / month</span>
              <span className="v">{Math.round(txns).toLocaleString("en-US")}</span>
            </div>
            <div className="row total">
              <span className="k">Monthly cost</span>
              <span className="v">{euro(cost)}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

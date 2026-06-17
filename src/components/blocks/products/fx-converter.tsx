"use client";

import { useState } from "react";
import styles from "./product-feature.module.css";

/** EUR-relative mid-market rates + fixed margin, ported from the reference. */
const RATES: Record<string, number> = {
  EUR: 1,
  USD: 1.0842,
  GBP: 0.8531,
  JPY: 169.41,
  BRL: 5.9806,
  PLN: 4.2811,
};
const MARGIN_BPS = 25;
const CURRENCIES = Object.keys(RATES);

function format(n: number, currency: string) {
  const decimals = currency === "JPY" ? 0 : 2;
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/**
 * Interactive FX converter — recomputes the result and the mid line whenever
 * the amount or either currency changes (mid = rate[to]/rate[from], minus the
 * fixed margin). Mirrors the lumina-claude converter script.
 */
export function FxConverter() {
  const [amount, setAmount] = useState("10,000.00");
  const [from, setFrom] = useState("EUR");
  const [to, setTo] = useState("USD");

  const value = Number.parseFloat(amount.replace(/[^0-9.]/g, "")) || 0;
  const mid = RATES[to] / RATES[from];
  const rate = mid * (1 - MARGIN_BPS / 10000);
  const result = value * rate;
  const midText = `mid ${mid.toFixed(mid > 20 ? 2 : 4)} · margin ${MARGIN_BPS} bps`;

  return (
    <div className={styles.fxConv} aria-label="Currency converter">
      <div className={styles.fxRow}>
        <input
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Amount"
        />
        <select value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From currency">
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.fxMid}>
        <span>{midText}</span>
        <span className={styles.line} />
        <span>t+0</span>
      </div>
      <div className={styles.fxRow}>
        <div>
          <div className={styles.fxOut}>
            {format(result, to)} <small>{to}</small>
          </div>
        </div>
        <select value={to} onChange={(e) => setTo(e.target.value)} aria-label="To currency">
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

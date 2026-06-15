"use client";

import { useState } from "react";

/** Small "copy" button used in install rows / code heads. */
export function CopyButton({ value, label = "copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable — no-op */
    }
  }

  return (
    <button className="copy-btn" type="button" onClick={handleCopy}>
      {copied ? "copied" : label}
    </button>
  );
}

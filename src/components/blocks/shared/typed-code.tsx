"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/styles";

type BadgeTone = "default" | "ok" | "accent";
type Token = { text: string; cls: string };

/**
 * Tokenise a JSON snippet into coloured segments matching the reference
 * (`tk-k` keys, `tk-s` string values, `tk-n` numbers; punctuation/whitespace
 * uncoloured). A string is a key when the next non-space char is a colon.
 */
function tokenizeJson(code: string): Token[] {
  const tokens: Token[] = [];
  const n = code.length;
  let i = 0;
  while (i < n) {
    const ch = code[i];
    if (ch === '"') {
      let j = i + 1;
      while (j < n) {
        if (code[j] === "\\") {
          j += 2;
          continue;
        }
        if (code[j] === '"') {
          j++;
          break;
        }
        j++;
      }
      let k = j;
      while (k < n && (code[k] === " " || code[k] === "\t")) k++;
      tokens.push({ text: code.slice(i, j), cls: code[k] === ":" ? "tk-k" : "tk-s" });
      i = j;
    } else if (/\d/.test(ch) || (ch === "-" && /\d/.test(code[i + 1] || ""))) {
      const match = code.slice(i).match(/^-?\d+(?:\.\d+)?/);
      const text = match ? match[0] : ch;
      tokens.push({ text, cls: "tk-n" });
      i += text.length;
    } else {
      let j = i + 1;
      while (j < n && code[j] !== '"' && !/\d/.test(code[j]) && !(code[j] === "-" && /\d/.test(code[j + 1] || ""))) {
        j++;
      }
      tokens.push({ text: code.slice(i, j), cls: "" });
      i = j;
    }
  }
  return tokens;
}

function badgePill(tone: BadgeTone | undefined) {
  return cn("pill", tone === "ok" && "ok", tone === "accent" && "acc");
}

/**
 * A code window that, when its step becomes active, types out the plain code
 * character-by-character (with a cursor) and then swaps in the syntax-coloured
 * version — a port of the lumina-claude `typeInto` behaviour. Honours
 * reduced-motion (shows the coloured code immediately).
 */
export function TypedCode({
  filename,
  badge,
  badgeTone,
  code = "",
  active = false,
  speed = 5,
  chunk = 2,
}: {
  filename?: string;
  badge?: string;
  badgeTone?: BadgeTone;
  code?: string;
  active?: boolean;
  speed?: number;
  chunk?: number;
}) {
  const tokens = useMemo(() => tokenizeJson(code), [code]);
  const [typing, setTyping] = useState(false);
  const [typed, setTyped] = useState(code.length);

  useEffect(() => {
    // Only animate on activation; reduced-motion leaves the coloured code as-is
    // (initial state already shows the full coloured snippet for SSR/no-JS).
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i = Math.min(i + chunk, code.length);
      setTyped(i);
      if (i < code.length) timer = setTimeout(tick, speed);
      else setTyping(false);
    };
    // Defer the initial reset out of the effect body (no synchronous setState).
    timer = setTimeout(() => {
      setTyping(true);
      setTyped(0);
      timer = setTimeout(tick, speed);
    }, 0);

    return () => clearTimeout(timer);
  }, [active, code, speed, chunk]);

  return (
    <div className="code-win">
      <div className="code-head">
        <span className="fname">{filename}</span>
        {badge ? <span className={badgePill(badgeTone)}>{badge}</span> : null}
      </div>
      <pre className="code-body">
        <code>
          {typing ? (
            code.slice(0, typed)
          ) : (
            tokens.map((token, i) =>
              token.cls ? (
                <span key={i} className={token.cls}>
                  {token.text}
                </span>
              ) : (
                <span key={i}>{token.text}</span>
              ),
            )
          )}
          <span className="cursor" />
        </code>
      </pre>
    </div>
  );
}

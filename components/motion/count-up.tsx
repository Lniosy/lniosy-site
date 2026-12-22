"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

function parseValue(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const raw = match[1];
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { n: Number(raw), suffix: match[2], decimals };
}

function formatCount(n: number, decimals: number, suffix: string) {
  const shown = decimals > 0 ? n.toFixed(decimals) : String(Math.round(n));
  return `${shown}${suffix}`;
}

export function CountUp({ value, className }: { value: string | number; className?: string }) {
  const label = String(value);
  const parsed = parseValue(label);
  const target = parsed?.n ?? null;
  const suffix = parsed?.suffix ?? "";
  const decimals = parsed?.decimals ?? 0;
  const reduce = useReducedMotion();
  const [text, setText] = useState(label);

  useEffect(() => {
    if (target === null || reduce) return;
    const start = performance.now();
    const duration = 450;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setText(formatCount(target * eased, decimals, suffix));
      if (t < 1) frame = requestAnimationFrame(tick);
      else setText(label);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [label, target, suffix, decimals, reduce]);

  const shown = reduce || target === null ? label : text;

  return (
    <span className={className}>
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

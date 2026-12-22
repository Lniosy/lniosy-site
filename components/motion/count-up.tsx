"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

function parseValue(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return null;
  return { n: Number(match[1]), suffix: match[2] };
}

export function CountUp({ value, className }: { value: string | number; className?: string }) {
  const label = String(value);
  const parsed = parseValue(label);
  const target = parsed?.n ?? null;
  const suffix = parsed?.suffix ?? "";
  const reduce = useReducedMotion();
  const [text, setText] = useState(label);

  useEffect(() => {
    if (target === null || reduce) return;
    const start = performance.now();
    const duration = 700;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setText(`${Math.round(target * eased)}${suffix}`);
      if (t < 1) frame = requestAnimationFrame(tick);
      else setText(label);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [label, target, suffix, reduce]);

  return <span className={className}>{reduce || target === null ? label : text}</span>;
}

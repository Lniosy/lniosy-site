"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "./Icons";

export default function CopyCode({
  label,
  value,
  hint,
  variant = "code",
  action,
}: {
  label: string;
  value: string;
  hint?: string;
  variant?: "code" | "link";
  action?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const actionText = action ?? (variant === "link" ? "复制完整链接" : "复制邀请码");

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setRipple({ x: event.clientX - rect.left, y: event.clientY - rect.top, id: Date.now() });
    const exact = value;
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error("no clipboard");
      await navigator.clipboard.writeText(exact);
    } catch {
      const t = document.createElement("textarea");
      t.value = exact;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      t.style.top = "0";
      t.style.left = "0";
      t.style.fontSize = "16px";
      document.body.appendChild(t);
      t.focus();
      t.select();
      t.setSelectionRange(0, exact.length);
      document.execCommand("copy");
      document.body.removeChild(t);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="min-w-0">
      <div className="flex h-12 min-w-0 items-center gap-2 rounded-full border border-line bg-copy py-0.5 pl-3 pr-0.5">
        <code title={value} className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[11px] leading-none text-muted">{value}</code>
        <motion.button
          type="button"
          onClick={copy}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 520, damping: 28 }}
          aria-label={copied ? `已复制${label}` : `${actionText}：${value}`}
          className={`relative inline-flex h-11 shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-full px-3 text-[11px] font-bold ${copied ? "bg-rebate text-rebate-ink" : "btn-solid"}`}
        >
          {ripple ? (
            <motion.span
              key={ripple.id}
              className="pointer-events-none absolute h-4 w-4 rounded-full bg-surface/50"
              style={{ left: ripple.x - 8, top: ripple.y - 8 }}
              initial={{ scale: 0, opacity: 0.7 }}
              animate={{ scale: 8, opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
          ) : null}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? "copied" : "idle"}
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.92 }}
              transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
              className="relative z-[1] inline-flex items-center gap-1"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "已复制" : actionText}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
      <span className="sr-only" aria-live="polite">{copied ? `已复制${label}` : ""}</span>
      {hint && <p className="mt-1.5 px-3 text-xs leading-5 text-muted">{hint}</p>}
    </div>
  );
}

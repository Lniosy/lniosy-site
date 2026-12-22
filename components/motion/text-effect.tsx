"use client";

import { motion, type Transition, type Variants } from "motion/react";
import { cn } from "@/lib/cn";

export type TextEffectProps = {
  children: string;
  per?: "word" | "char" | "line";
  as?: "span" | "p" | "h1";
  className?: string;
  delay?: number;
};

const item: Variants = {
  hidden: { opacity: 1, y: 8, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function TextEffect({ children, per = "char", as = "span", className, delay = 0 }: TextEffectProps) {
  const segments = per === "line" ? children.split("\n") : per === "word" ? children.split(/(\s+)/) : Array.from(children);
  const MotionTag = motion[as];
  const container: Variants = {
    hidden: { opacity: 1 },
    visible: { opacity: 1, transition: { staggerChildren: 0.028, delayChildren: delay } },
  };
  const segmentTransition: Transition = { duration: 0.28, ease: [0.2, 0, 0, 1] };

  return (
    <MotionTag initial="hidden" animate="visible" variants={container} className={cn(className)}>
      {segments.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          variants={item}
          transition={segmentTransition}
          className={per === "line" ? "block" : "inline-block whitespace-pre"}
        >
          {segment}
        </motion.span>
      ))}
    </MotionTag>
  );
}

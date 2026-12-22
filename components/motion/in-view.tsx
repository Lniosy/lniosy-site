"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import { cn } from "@/lib/cn";

export type InViewProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  transition?: Transition;
};

export function InView({
  children,
  className,
  delay = 0,
  once = true,
  transition = { duration: 0.28, ease: [0.2, 0, 0, 1] },
}: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(true);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;

    const rect = node.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.96 && rect.bottom > 24;
    if (alreadyVisible) return;

    const arm = window.requestAnimationFrame(() => {
      setArmed(true);
      setShown(false);
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setShown(false);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    const failsafe = window.setTimeout(() => setShown(true), 1400);
    return () => {
      window.cancelAnimationFrame(arm);
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, [once, reduce]);

  const hidden = armed && !shown && !reduce;

  return (
    <motion.div
      ref={ref}
      className={cn("min-w-0", className)}
      initial={false}
      animate={hidden ? { opacity: 0.001, y: 14 } : { opacity: 1, y: 0 }}
      transition={{ ...transition, delay: hidden ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

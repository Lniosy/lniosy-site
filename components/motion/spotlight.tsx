"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform, type SpringOptions } from "motion/react";
import { cn } from "@/lib/cn";
import { useFinePointer } from "./use-fine-pointer";

export type SpotlightProps = {
  className?: string;
  size?: number;
  springOptions?: SpringOptions;
};

export function Spotlight({
  className,
  size = 220,
  springOptions = { bounce: 0, stiffness: 180, damping: 24 },
}: SpotlightProps) {
  const fine = useFinePointer();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [parentElement, setParentElement] = useState<HTMLElement | null>(null);

  const mouseX = useSpring(0, springOptions);
  const mouseY = useSpring(0, springOptions);
  const spotlightLeft = useTransform(mouseX, (x) => `${x - size / 2}px`);
  const spotlightTop = useTransform(mouseY, (y) => `${y - size / 2}px`);

  useEffect(() => {
    if (!fine || !containerRef.current) return;
    const parent = containerRef.current.parentElement;
    if (!parent) return;
    const previousPosition = parent.style.position;
    const previousOverflow = parent.style.overflow;
    if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    parent.style.overflow = "hidden";
    setParentElement(parent);
    return () => {
      parent.style.position = previousPosition;
      parent.style.overflow = previousOverflow;
    };
  }, [fine]);

  const handleMouseMove = useCallback(
    (event: MouseEvent) => {
      if (!parentElement) return;
      const { left, top } = parentElement.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
    },
    [mouseX, mouseY, parentElement],
  );

  useEffect(() => {
    if (!parentElement) return;
    const abortController = new AbortController();
    parentElement.addEventListener("mousemove", handleMouseMove, { signal: abortController.signal });
    parentElement.addEventListener("mouseenter", () => setIsHovered(true), { signal: abortController.signal });
    parentElement.addEventListener("mouseleave", () => setIsHovered(false), { signal: abortController.signal });
    return () => abortController.abort();
  }, [parentElement, handleMouseMove]);

  if (!fine) return null;

  return (
    <motion.div
      ref={containerRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_72%)] blur-2xl transition-opacity duration-200",
        "from-[var(--glow-a)]/55 via-[var(--glow-b)]/25 to-transparent",
        isHovered ? "opacity-100" : "opacity-0",
        className,
      )}
      style={{
        width: size,
        height: size,
        left: spotlightLeft,
        top: spotlightTop,
      }}
    />
  );
}

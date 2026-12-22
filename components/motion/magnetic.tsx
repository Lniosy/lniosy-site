"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, type SpringOptions } from "motion/react";
import { cn } from "@/lib/cn";
import { useFinePointer } from "./use-fine-pointer";

const SPRING_CONFIG = { stiffness: 220, damping: 18, mass: 0.2 };

export type MagneticProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
  range?: number;
  actionArea?: "self" | "parent" | "global";
  springOptions?: SpringOptions;
};

export function Magnetic({
  children,
  className,
  intensity = 0.18,
  range = 72,
  actionArea = "self",
  springOptions = SPRING_CONFIG,
}: MagneticProps) {
  const fine = useFinePointer();
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springOptions);
  const springY = useSpring(y, springOptions);

  useEffect(() => {
    if (!fine) return;
    const calculateDistance = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const distanceX = e.clientX - (rect.left + rect.width / 2);
      const distanceY = e.clientY - (rect.top + rect.height / 2);
      const absoluteDistance = Math.sqrt(distanceX ** 2 + distanceY ** 2);
      if ((isHovered || actionArea === "global") && absoluteDistance <= range) {
        const scale = 1 - absoluteDistance / range;
        x.set(distanceX * intensity * scale);
        y.set(distanceY * intensity * scale);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    document.addEventListener("mousemove", calculateDistance);
    return () => document.removeEventListener("mousemove", calculateDistance);
  }, [fine, isHovered, intensity, range, x, y, actionArea]);

  useEffect(() => {
    if (!fine) return;
    if (actionArea === "parent" && ref.current?.parentElement) {
      const parent = ref.current.parentElement;
      const handleParentEnter = () => setIsHovered(true);
      const handleParentLeave = () => setIsHovered(false);
      parent.addEventListener("mouseenter", handleParentEnter);
      parent.addEventListener("mouseleave", handleParentLeave);
      return () => {
        parent.removeEventListener("mouseenter", handleParentEnter);
        parent.removeEventListener("mouseleave", handleParentLeave);
      };
    }
  }, [actionArea, fine]);

  if (!fine) return <div className={cn(className ?? "inline-flex")}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={cn(className ?? "inline-flex")}
      onMouseEnter={actionArea === "self" ? () => setIsHovered(true) : undefined}
      onMouseLeave={
        actionArea === "self"
          ? () => {
              setIsHovered(false);
              x.set(0);
              y.set(0);
            }
          : undefined
      }
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.div>
  );
}

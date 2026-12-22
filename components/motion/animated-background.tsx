"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, type Transition } from "motion/react";
import { cn } from "@/lib/cn";

type AnimatedChildProps = {
  "data-id": string;
  className?: string;
  children?: ReactNode;
  onMouseEnter?: React.MouseEventHandler;
  onMouseLeave?: React.MouseEventHandler;
  onClick?: React.MouseEventHandler;
  "data-checked"?: string;
};

export type AnimatedBackgroundProps = {
  children: ReactElement<AnimatedChildProps>[] | ReactElement<AnimatedChildProps>;
  defaultValue?: string;
  onValueChange?: (newActiveId: string | null) => void;
  className?: string;
  transition?: Transition;
  enableHover?: boolean;
};

export function AnimatedBackground({
  children,
  defaultValue,
  onValueChange,
  className,
  transition = { type: "spring", bounce: 0.18, duration: 0.35 },
  enableHover = false,
}: AnimatedBackgroundProps) {
  const [activeId, setActiveId] = useState<string | null>(defaultValue ?? null);
  const [seenDefault, setSeenDefault] = useState(defaultValue);
  const uniqueId = useId();

  if (defaultValue !== seenDefault) {
    setSeenDefault(defaultValue);
    setActiveId(defaultValue ?? null);
  }

  const handleSetActiveId = (id: string | null) => {
    setActiveId(id);
    onValueChange?.(id);
  };

  return Children.map(children, (child) => {
    if (!isValidElement<AnimatedChildProps>(child)) return child;
    const id = child.props["data-id"];

    const interactionProps = enableHover
      ? {
          onMouseEnter: (event: React.MouseEvent) => {
            child.props.onMouseEnter?.(event);
            handleSetActiveId(id);
          },
          onMouseLeave: (event: React.MouseEvent) => {
            child.props.onMouseLeave?.(event);
            handleSetActiveId(defaultValue ?? null);
          },
        }
      : {
          onClick: (event: React.MouseEvent) => {
            child.props.onClick?.(event);
            handleSetActiveId(id);
          },
        };

    return cloneElement(
      child,
      {
        className: cn("relative", child.props.className),
        "data-checked": activeId === id ? "true" : "false",
        ...interactionProps,
      },
      <>
        <AnimatePresence initial={false}>
          {activeId === id ? (
            <motion.div
              layoutId={`background-${uniqueId}`}
              className={cn("absolute inset-0", className)}
              transition={transition}
              initial={{ opacity: defaultValue ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          ) : null}
        </AnimatePresence>
        <span className="relative z-[1] inline-flex min-w-0 items-center gap-[inherit]">{child.props.children}</span>
      </>,
    );
  });
}

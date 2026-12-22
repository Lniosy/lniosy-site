import { cn } from "@/lib/cn";

export function ShinyText({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("shiny-text", className)}>{children}</span>;
}

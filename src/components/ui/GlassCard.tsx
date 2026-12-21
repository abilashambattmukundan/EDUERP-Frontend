import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/utils";

type Props = HTMLAttributes<HTMLDivElement> & { children: ReactNode; className?: string };

export function GlassCard({ children, className, ...props }: Props) {
  return <div className={cn("glass-card", className)} {...props}>{children}</div>;
}
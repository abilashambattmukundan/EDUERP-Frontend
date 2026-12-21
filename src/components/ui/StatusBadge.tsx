import type { ReactNode } from "react";

type Props = { children: ReactNode; tone?: "success" | "warning" | "danger" | "info" | "neutral" };

export function StatusBadge({ children, tone = "neutral" }: Props) {
  return <span className={`status-badge status-${tone}`}><i />{children}</span>;
}
import { initials } from "../../lib/utils";

type Props = { name: string; color?: "violet" | "mint" | "amber" | "blue"; size?: "sm" | "md" | "lg" };

export function Avatar({ name, color = "violet", size = "md" }: Props) {
  return <span className={`avatar avatar-${color} avatar-${size}`} aria-label={name}>{initials(name)}</span>;
}
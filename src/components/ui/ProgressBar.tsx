type Props = { value: number; color?: "violet" | "blue" | "amber" | "mint"; height?: number };

export function ProgressBar({ value, color = "violet", height = 7 }: Props) {
  return <div className="progress-track" style={{ height }}><span className={`progress-fill fill-${color}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}
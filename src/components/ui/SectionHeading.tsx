import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode };

export function SectionHeading({ eyebrow, title, subtitle, action }: Props) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {action && <div className="section-action">{action}</div>}
    </div>
  );
}
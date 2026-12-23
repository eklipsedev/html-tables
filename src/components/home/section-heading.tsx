import type { ReactNode } from "react";
import { cn } from "cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(className)}>
      <p className="eyebrow">{eyebrow}</p>
      <div className="section-kicker flex flex-wrap items-end justify-between gap-3">
        <h2 className="max-w-xl text-[28px] font-semibold tracking-[-0.03em] md:text-[32px]">{title}</h2>
        {action}
      </div>
      {description ? (
        <p className="section-lede max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

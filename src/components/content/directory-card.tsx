import Link from "next/link";
import { cn } from "cn";

export function DirectoryCard({
  href,
  kicker,
  title,
  description,
  action = "View reference →",
  mono = true,
  testId,
}: {
  href: string;
  kicker?: string;
  title: string;
  description: string;
  action?: string;
  mono?: boolean;
  testId?: string;
}) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className="group flex h-full flex-col rounded-lg border border-border bg-white p-5 motion-safe:transition-[border-color,box-shadow] duration-150 hover:border-brand/50 hover:shadow-[0_1px_0_0_rgb(239_68_68_/_0.08)] focus-visible:border-brand"
    >
      {kicker ? (
        <span
          className={
            mono
              ? "font-mono text-[15px] font-semibold tracking-tight text-brand-dark"
              : "font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase"
          }
        >
          {kicker}
        </span>
      ) : null}
      <span className={cn("text-[17px] font-semibold tracking-tight text-foreground", kicker && "mt-1.5")}>{title}</span>
      <span className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</span>
      <span className="mt-auto pt-4 text-[13px] font-medium text-brand-dark">{action}</span>
    </Link>
  );
}

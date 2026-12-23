import type { ReactNode } from "react";
import { cn } from "cn";

export function GeneratorPanelHeader({
  title,
  icon,
  variant = "light",
  hideOnMobile = false,
  children,
}: {
  title: string;
  icon?: ReactNode;
  variant?: "light" | "dark";
  hideOnMobile?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[52px] flex-wrap items-center gap-2 px-4 py-2",
        variant === "dark" ? "border-b border-white/10" : "border-b border-border",
        hideOnMobile && "hidden lg:flex",
      )}
    >
      {icon ? <span className="text-muted-foreground">{icon}</span> : null}
      <h2 className={cn("text-[14px] leading-5 font-semibold", variant === "dark" && "text-zinc-100")}>{title}</h2>
      {children ? <div className="ml-auto flex flex-wrap items-center gap-1">{children}</div> : null}
    </div>
  );
}

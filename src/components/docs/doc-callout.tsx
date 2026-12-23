import { AlertTriangle, Info, Shield } from "lucide-react";
import { cn } from "cn";

const tones = {
  note: { label: "Note", icon: Info, className: "border-border bg-muted" },
  tip: { label: "Tip", icon: Info, className: "border-border bg-muted" },
  warning: { label: "Warning", icon: AlertTriangle, className: "border-amber-200 bg-amber-50" },
  accessibility: { label: "Accessibility", icon: Shield, className: "border-border bg-brand-soft/60" },
};

export function DocCallout({
  tone = "note",
  children,
}: {
  tone?: keyof typeof tones;
  children: React.ReactNode;
}) {
  const config = tones[tone];
  const Icon = config.icon;
  return (
    <aside className={cn("my-5 flex gap-3 rounded-lg border px-4 py-3 text-sm leading-6", config.className)}>
      <Icon className="mt-0.5 size-4 shrink-0 text-brand-dark" aria-hidden="true" />
      <div>
        <p className="font-medium">{config.label}</p>
        <div className="mt-1 text-secondary-foreground">{children}</div>
      </div>
    </aside>
  );
}

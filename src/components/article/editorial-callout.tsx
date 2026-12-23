import { AlertTriangle, Info, Lightbulb, Shield, Table2, XCircle } from "lucide-react";
import { cn } from "cn";
import type { CalloutTone } from "@/lib/content/types";

const tones: Record<
  CalloutTone,
  { label: string; icon: typeof Info; className: string; iconClass: string }
> = {
  tip: {
    label: "Tip",
    icon: Lightbulb,
    className: "border-emerald-200/80 bg-emerald-50/80",
    iconClass: "text-emerald-800",
  },
  note: {
    label: "Note",
    icon: Info,
    className: "border-sky-200/80 bg-sky-50/70",
    iconClass: "text-sky-800",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    className: "border-amber-200 bg-amber-50",
    iconClass: "text-amber-800",
  },
  mistake: {
    label: "Common mistake",
    icon: XCircle,
    className: "border-red-200/80 bg-red-50/80",
    iconClass: "text-brand-dark",
  },
  accessibility: {
    label: "Accessibility",
    icon: Shield,
    className: "border-violet-200/80 bg-violet-50/70",
    iconClass: "text-violet-800",
  },
  generator: {
    label: "Generator",
    icon: Table2,
    className: "border-brand/30 bg-brand-soft",
    iconClass: "text-brand-dark",
  },
};

export function EditorialCallout({
  tone = "note",
  heading,
  children,
}: {
  tone?: CalloutTone | string;
  heading?: string;
  children: React.ReactNode;
}) {
  const config = tones[(tone as CalloutTone) in tones ? (tone as CalloutTone) : "note"];
  const Icon = config.icon;
  return (
    <aside
      className={cn("my-6 flex gap-3 rounded-lg border px-5 py-4 text-[15px] leading-7", config.className)}
      data-testid="editorial-callout"
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", config.iconClass)} aria-hidden="true" />
      <div className="min-w-0">
        <p className="font-medium text-foreground">{heading || config.label}</p>
        <div className="mt-1 text-secondary-foreground">{children}</div>
      </div>
    </aside>
  );
}

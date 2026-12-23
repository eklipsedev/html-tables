import { Accessibility, AlertTriangle, CircleAlert, Info, Lightbulb } from "lucide-react";
import { cn } from "cn";
import type { CalloutTone } from "@/lib/content/types";

const tones: Record<
  Exclude<CalloutTone, "generator">,
  { label: string; icon: typeof Info; className: string; iconClass: string }
> = {
  tip: {
    label: "Tip",
    icon: Lightbulb,
    className: "border-emerald-200/90 bg-emerald-50/70",
    iconClass: "text-emerald-800",
  },
  note: {
    label: "Note",
    icon: Info,
    className: "border-sky-200/90 bg-sky-50/70",
    iconClass: "text-sky-800",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    className: "border-amber-200 bg-amber-50/80",
    iconClass: "text-amber-800",
  },
  mistake: {
    label: "Common mistake",
    icon: CircleAlert,
    className: "border-red-200/90 bg-red-50/80",
    iconClass: "text-brand-dark",
  },
  accessibility: {
    label: "Accessibility",
    icon: Accessibility,
    className: "border-violet-200/90 bg-violet-50/70",
    iconClass: "text-violet-800",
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
  const resolved = (tone === "generator" ? "tip" : tone) as keyof typeof tones;
  const config = tones[resolved] ?? tones.note;
  const Icon = config.icon;
  const title = heading || config.label;
  const body =
    typeof children === "string" || typeof children === "number" ? <p>{children}</p> : children;

  return (
    <aside
      className={cn("article-callout", config.className)}
      data-testid="editorial-callout"
    >
      <div className="article-callout__header">
        <Icon className={cn("article-callout__icon", config.iconClass)} aria-hidden="true" />
        <p className="article-callout__title">{title}</p>
      </div>
      {body ? <div className="article-callout__body">{body}</div> : null}
    </aside>
  );
}

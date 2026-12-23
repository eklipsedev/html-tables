import { STYLE_PRESETS, type StylePresetId } from "@/lib/table-engine";
import { cn } from "cn";

function MiniTable({ id }: { id: StylePresetId }) {
  const styles = STYLE_PRESETS[id].styles;
  const headerBg = styles.headerBackground ?? "#eceff1";
  const headerColor = styles.headerTextColor ?? "#000";
  const bodyBg = styles.bodyBackground ?? "#fff";
  const stripe = styles.stripedRows ? (styles.stripeBackground ?? "#f4f4f5") : bodyBg;
  const border = `${styles.borderWidth?.value ?? 1}${styles.borderWidth?.unit ?? "px"} ${styles.borderStyle ?? "solid"} ${styles.borderColor ?? "#dededf"}`;
  const none = styles.borderStyle === "none" || styles.borderWidth?.value === 0;
  const radius = styles.borderRadius ? `${styles.borderRadius.value}${styles.borderRadius.unit}` : "3px";

  return (
    <div
      className="h-[42px] overflow-hidden"
      style={{
        border: none ? "1px solid #d4d4d8" : border,
        background: bodyBg,
        borderRadius: radius,
      }}
    >
      <div className="grid h-full grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div
            key={`h${i}`}
            className="h-[14px]"
            style={{
              background: headerBg,
              borderLeft: i && !none ? border : i ? "1px solid #e4e4e7" : undefined,
            }}
          />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={`b${i}`}
            className="h-[14px]"
            style={{
              background: i >= 3 ? stripe : bodyBg,
              borderTop: none ? "1px solid #eceff1" : border,
              borderLeft: i % 3 ? (none ? "1px solid #eceff1" : border) : undefined,
            }}
          />
        ))}
      </div>
      <span className="sr-only" style={{ color: headerColor }}>
        {STYLE_PRESETS[id].label} preview
      </span>
    </div>
  );
}

export function PresetPreviewButton({
  id,
  selected,
  onSelect,
}: {
  id: StylePresetId;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex h-full min-h-[76px] flex-col rounded-md border border-border bg-white p-1.5 text-left transition-colors duration-150 hover:border-brand/40",
        selected && "border-brand bg-brand-soft/40 ring-2 ring-brand/30",
      )}
    >
      <MiniTable id={id} />
      <span className="mt-auto block pt-1.5 text-center text-[11px] leading-4 font-medium text-foreground">
        {STYLE_PRESETS[id].label}
      </span>
    </button>
  );
}

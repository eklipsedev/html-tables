import { cn } from "cn";

export function CollectionIntroArt({
  token = "<table>",
  className,
}: {
  token?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-y-0 right-0 hidden w-[min(40%,24rem)] overflow-hidden md:block",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(226 228 233 / 0.7) 1px, transparent 1px), linear-gradient(to bottom, rgb(226 228 233 / 0.7) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(90deg, transparent, rgb(0 0 0 / 0.45) 22%, rgb(0 0 0 / 0.55) 70%, transparent 100%)",
        }}
      />
      <p className="absolute top-[22%] right-[6%] max-w-[90%] truncate font-mono text-[52px] leading-none font-medium text-foreground/[0.08] lg:text-[64px]">
        {token}
      </p>
      <div className="absolute top-[46%] left-[24%] h-[26px] w-[52px] rounded-[2px] border border-brand/80 bg-brand/10">
        <span className="absolute -right-[3px] -bottom-[3px] size-1.5 bg-brand" />
      </div>
      <div className="absolute top-[58%] left-[46%] h-[26px] w-[40px] rounded-[2px] border border-brand/40 bg-white/30" />
    </div>
  );
}

export function TagsIntroArt({ className }: { className?: string }) {
  return <CollectionIntroArt token="<table>" className={className} />;
}

export function SpreadsheetHeroGrid({ className }: { className?: string }) {
  const gridMask =
    "linear-gradient(90deg, transparent, rgb(0 0 0 / 0.55) 18%, rgb(0 0 0 / 0.7) 70%, transparent 100%), linear-gradient(180deg, rgb(0 0 0 / 0.9) 0%, rgb(0 0 0 / 0.8) 48%, rgb(0 0 0 / 0.28) 78%, transparent 100%)";

  return (
    <div
      className={cn("pointer-events-none absolute top-6 right-0 bottom-0 w-[min(38%,28rem)] overflow-hidden md:top-8", className)}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(226 228 233 / 0.85) 1px, transparent 1px), linear-gradient(to bottom, rgb(226 228 233 / 0.85) 1px, transparent 1px)",
          backgroundSize: "32px 28px",
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
      <div className="absolute top-[28%] left-[28%] h-[26px] w-[56px] rounded-[2px] border border-brand bg-brand/10">
        <span className="absolute -right-[3px] -bottom-[3px] size-1.5 bg-brand" />
      </div>
      <div className="absolute top-[34%] left-[50%] h-[48px] w-[88px] rounded-[2px] border border-brand bg-brand/[0.07]">
        <span className="absolute -right-[3px] -bottom-[3px] size-1.5 bg-brand" />
      </div>
      <div className="absolute top-[18%] right-[12%] h-[26px] w-[32px] rounded-[2px] border border-brand/80 bg-white/40">
        <span className="absolute -right-[3px] -bottom-[3px] size-1.5 bg-brand" />
      </div>
    </div>
  );
}

export function HowItWorksPaste({ className }: { className?: string }) {
  const cells = [
    ["Product", "Category", "Price"],
    ["Keyboard", "Accessories", "$129"],
    ["Mouse", "Accessories", "$59"],
    ["USB-C Hub", "Electronics", "$79"],
  ];
  return (
    <div
      className={cn(
        "group relative h-[148px] overflow-hidden rounded-lg border border-border bg-white p-3 motion-safe:transition-colors",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[4px] border border-border text-[10px] leading-none">
        {cells.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-3">
            {row.map((cell, columnIndex) => {
              const selected = rowIndex > 0 && rowIndex < 3 && columnIndex < 2;
              return (
                <div
                  key={cell}
                  className={cn(
                    "truncate border-border px-1.5 py-2",
                    columnIndex && "border-l",
                    rowIndex && "border-t",
                    rowIndex === 0 && "bg-[#202124] font-medium text-white",
                    selected &&
                      "relative z-10 bg-brand-soft ring-1 ring-brand motion-safe:group-hover:bg-brand/15",
                  )}
                >
                  {cell}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-border bg-white px-2 py-1 font-mono text-[10px] text-muted-foreground shadow-sm">
        <span className="size-1.5 rounded-full bg-brand" />
        Paste
      </div>
    </div>
  );
}

export function HowItWorksStyle({ className }: { className?: string }) {
  return (
    <div className={cn("group relative h-[148px] overflow-hidden rounded-lg border border-border bg-white p-3", className)}>
      <div className="overflow-hidden rounded-[4px] border border-border text-[10px]">
        <div className="grid grid-cols-3 bg-[#202124] font-medium text-white motion-safe:transition-colors motion-safe:group-hover:bg-brand-action">
          {["Name", "Type", "Qty"].map((label) => (
            <div key={label} className="px-1.5 py-2">
              {label}
            </div>
          ))}
        </div>
        {[
          ["Keyboard", "Gear", "24"],
          ["Mouse", "Gear", "48"],
        ].map((row, rowIndex) => (
          <div key={row[0]} className={cn("grid grid-cols-3 border-t border-border", rowIndex === 1 && "bg-[#f7f8fa]")}>
            {row.map((cell) => (
              <div key={cell} className="px-1.5 py-2">
                {cell}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md border border-border bg-white px-2 py-1 shadow-sm">
        <span className="flex gap-1">
          <span className="size-3 rounded-[3px] border border-border bg-[#202124] motion-safe:group-hover:bg-brand-action" />
          <span className="size-3 rounded-[3px] border border-border bg-brand" />
          <span className="size-3 rounded-[3px] border border-border bg-white" />
        </span>
        <span className="rounded bg-brand-soft px-1 font-mono text-[9px] text-brand-dark">Dark header</span>
      </div>
    </div>
  );
}

export function HowItWorksCode({ className }: { className?: string }) {
  return (
    <div className={cn("group relative h-[148px] overflow-hidden rounded-lg border border-zinc-800 bg-code p-3 font-mono text-[10px] leading-4", className)}>
      <div>
        <span className="syntax-punct">{"<"}</span>
        <span className="syntax-tag">table</span>
        <span className="syntax-punct">{">"}</span>
      </div>
      <div className="pl-3">
        <span className="syntax-punct">{"<"}</span>
        <span className="syntax-tag">thead</span>
        <span className="syntax-punct">{">"}</span>
      </div>
      <div className="pl-6">
        <span className="syntax-punct">{"<"}</span>
        <span className="syntax-tag">tr</span>
        <span className="syntax-punct">{">"}</span>
      </div>
      <div className="pl-9">
        <span className="syntax-punct">{"<"}</span>
        <span className="syntax-tag">th</span>
        <span className="syntax-punct">{">"}</span>
        Product
        <span className="syntax-punct">{"</"}</span>
        <span className="syntax-tag">th</span>
        <span className="syntax-punct">{">"}</span>
      </div>
      <div className="pl-3">
        <span className="syntax-punct">{"<"}</span>
        <span className="syntax-tag">tbody</span>
        <span className="syntax-punct">{">"}</span>
      </div>
      <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
        <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-zinc-200">Copy</span>
        <span className="rounded-md bg-brand-action px-2 py-1 text-[10px] font-medium text-white opacity-0 motion-safe:transition-opacity motion-safe:group-hover:opacity-100">
          Copied
        </span>
      </div>
    </div>
  );
}

export function CtaTableArt({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-[240px] w-full max-w-[440px]", className)}
      viewBox="0 0 420 220"
      fill="none"
      aria-hidden="true"
    >
      <rect x="24" y="28" width="372" height="164" rx="8" stroke="white" strokeOpacity="0.5" />
      {[0, 1, 2, 3, 4, 5].map((col) => (
        <line key={`c${col}`} x1={24 + col * 62} y1="28" x2={24 + col * 62} y2="192" stroke="white" strokeOpacity="0.22" />
      ))}
      {[0, 1, 2, 3, 4].map((row) => (
        <line key={`r${row}`} x1="24" y1={28 + row * 41} x2="396" y2={28 + row * 41} stroke="white" strokeOpacity="0.22" />
      ))}
      <rect x="148" y="69" width="124" height="82" fill="white" fillOpacity="0.18" stroke="white" strokeWidth="2" />
      <rect x="146" y="67" width="6" height="6" fill="white" />
      <rect x="268" y="67" width="6" height="6" fill="white" />
      <rect x="146" y="147" width="6" height="6" fill="white" />
      <rect x="268" y="147" width="6" height="6" fill="white" />
      <text x="32" y="22" fill="white" fillOpacity="0.85" fontFamily="ui-monospace, monospace" fontSize="11">
        HTML
      </text>
      <text x="338" y="214" fill="white" fillOpacity="0.85" fontFamily="ui-monospace, monospace" fontSize="11">
        CSS
      </text>
    </svg>
  );
}

export function ArticleThumb({
  variant = "generic",
  className,
}: {
  variant?: "sticky" | "beginner" | "merge" | "generic";
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-[16/9] overflow-hidden border-b border-border bg-[#f7f8fa]", className)} aria-hidden="true">
      {variant === "sticky" ? (
        <div className="absolute inset-4 overflow-hidden rounded-md border border-border bg-white shadow-sm">
          <div className="grid h-full grid-cols-[minmax(0,1fr)_10px]">
            <div className="grid min-w-0 grid-cols-3 self-start text-[9px] leading-none">
              {["Product", "Price", "Stock"].map((label) => (
                <div key={label} className="bg-brand-action px-1.5 py-1.5 font-medium text-white">
                  {label}
                </div>
              ))}
              {["Keyboard", "$129", "24", "Mouse", "$59", "48", "Hub", "$79", "16", "Stand", "$49", "32"].map((cell, index) => (
                <div
                  key={`${cell}-${index}`}
                  className={cn("border-t border-border px-1.5 py-1.5", index > 5 && "opacity-45")}
                >
                  {cell}
                </div>
              ))}
            </div>
            <div className="flex justify-center border-l border-border bg-[#f4f4f5] pt-9" aria-hidden="true">
              <span className="h-8 w-1.5 rounded-full bg-brand-action/80" />
            </div>
          </div>
        </div>
      ) : null}
      {variant === "beginner" ? (
        <div className="absolute inset-4 overflow-hidden rounded-md bg-code p-3.5 font-mono text-[10px] leading-[1.55] text-zinc-200">
          <div>
            <span className="syntax-punct">{"<"}</span>
            <span className="syntax-tag">table</span>
            <span className="syntax-punct">{">"}</span>
          </div>
          <div className="pl-3">
            <span className="syntax-punct">{"<"}</span>
            <span className="syntax-tag">caption</span>
            <span className="syntax-punct">{">"}</span>
            Inventory
            <span className="syntax-punct">{"</"}</span>
            <span className="syntax-tag">caption</span>
            <span className="syntax-punct">{">"}</span>
          </div>
          <div className="pl-3">
            <span className="syntax-punct">{"<"}</span>
            <span className="syntax-tag">thead</span>
            <span className="syntax-punct">{">"}</span>
          </div>
          <div className="pl-6">
            <span className="syntax-punct">{"<"}</span>
            <span className="syntax-tag">tr</span>
            <span className="syntax-punct">{">"}</span>
            <span className="syntax-punct">{"<"}</span>
            <span className="syntax-tag">th</span>
            <span className="syntax-punct">{">"}</span>
            Product
            <span className="syntax-punct">{"</"}</span>
            <span className="syntax-tag">th</span>
            <span className="syntax-punct">{">"}</span>
          </div>
          <div className="pl-3">
            <span className="syntax-punct">{"<"}</span>
            <span className="syntax-tag">tbody</span>
            <span className="syntax-punct">{">"}</span>
          </div>
          <div className="pl-6">
            <span className="syntax-punct">{"<"}</span>
            <span className="syntax-tag">td</span>
            <span className="syntax-punct">{">"}</span>
            Keyboard
            <span className="syntax-punct">{"</"}</span>
            <span className="syntax-tag">td</span>
            <span className="syntax-punct">{">"}</span>
          </div>
        </div>
      ) : null}
      {variant === "merge" ? (
        <div className="absolute inset-4 overflow-hidden rounded-md border border-border bg-white p-3 shadow-sm">
          <div className="relative text-[9px]">
            <div className="grid grid-cols-3 rounded-[4px] border border-border">
              <div className="relative z-10 col-span-2 border-b border-transparent bg-brand-soft px-2 py-2 font-medium outline outline-brand">
                Contact
                <span className="absolute -top-2 right-2 rounded-sm bg-white px-1 font-mono text-[8px] text-brand-dark">
                  colspan=&quot;2&quot;
                </span>
              </div>
              <div className="border-b border-l border-border bg-[#202124] px-2 py-2 text-white">Qty</div>
              <div className="px-2 py-2">Ada</div>
              <div className="border-l border-border px-2 py-2">Email</div>
              <div className="border-l border-border px-2 py-2">2</div>
              <div className="border-t border-border px-2 py-2">Lin</div>
              <div className="border-t border-l border-border px-2 py-2">Phone</div>
              <div className="border-t border-l border-border px-2 py-2">1</div>
            </div>
          </div>
        </div>
      ) : null}
      {variant === "generic" ? (
        <>
          <div className="absolute inset-0 spreadsheet-grid opacity-70" />
          <div className="absolute inset-6 overflow-hidden rounded-md border border-border bg-white shadow-sm">
            <div className="h-7 bg-[#202124]" />
            <div className="grid grid-cols-3">
              {Array.from({ length: 6 }, (_, cell) => (
                <div key={cell} className={cn("h-6 border-t border-border", cell % 3 && "border-l", cell === 4 && "bg-brand-soft")} />
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

export function FooterGridWatermark({ className }: { className?: string }) {
  const gridMask =
    "linear-gradient(to top, transparent 0, transparent 22px, rgb(0 0 0 / 0.35) 36px, rgb(0 0 0 / 0.95) 58px, rgb(0 0 0 / 0.95) 78%, transparent 100%), linear-gradient(to left, rgb(0 0 0 / 0.95) 0%, rgb(0 0 0 / 0.85) 28%, rgb(0 0 0 / 0.22) 52%, transparent 72%)";

  return (
    <div
      className={cn(
        "pointer-events-none absolute right-[-64px] bottom-0 hidden overflow-hidden lg:block",
        "h-[156px] w-[340px]",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.28] lg:opacity-[0.32]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(226 228 233 / 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgb(226 228 233 / 0.55) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
      <div className="absolute right-[88px] bottom-[50px] h-10 w-[4.75rem] rounded-[2px] border border-brand/50 bg-brand/[0.1]">
        <span className="absolute -top-[3px] -left-[3px] size-1.5 bg-brand/80" />
        <span className="absolute -top-[3px] -right-[3px] size-1.5 bg-brand/80" />
        <span className="absolute -bottom-[3px] -left-[3px] size-1.5 bg-brand/80" />
        <span className="absolute -right-[3px] -bottom-[3px] size-1.5 bg-brand/80" />
      </div>
    </div>
  );
}

export function articleThumbVariant(slug: string): "sticky" | "beginner" | "merge" | "generic" {
  if (slug.includes("sticky")) return "sticky";
  if (slug.includes("beginner")) return "beginner";
  if (slug.includes("merge")) return "merge";
  return "generic";
}

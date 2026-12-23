"use client";

import type { ReactNode } from "react";
import {
  Columns3,
  Download,
  Info,
  LayoutTemplate,
  PanelLeftClose,
  Palette,
  SlidersHorizontal,
  Square,
  Type,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DEFAULT_STYLES, STYLE_PRESETS, type CssLength, type CssUnit, type StylePresetId, type TableStyles } from "@/lib/table-engine";
import { useGeneratorStore } from "@/stores/generator-store";
import { GeneratorPanelHeader } from "./panel-header";
import { PresetPreviewButton } from "./preset-preview";

const UNITS: CssUnit[] = ["px", "%", "em", "rem", "ch", "vh", "vw"];

function isPresetActive(styles: TableStyles, id: StylePresetId): boolean {
  const preset = STYLE_PRESETS[id].styles;
  return (
    styles.headerBackground === preset.headerBackground &&
    styles.headerTextColor === preset.headerTextColor &&
    styles.stripedRows === preset.stripedRows &&
    styles.borderStyle === preset.borderStyle &&
    styles.borderWidth.value === preset.borderWidth?.value &&
    styles.borderColor === preset.borderColor
  );
}

function ColorField({
  label,
  value,
  onChange,
  defaultValue,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  defaultValue?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Label className="text-[13px]">{label}</Label>
        {defaultValue && value !== defaultValue ? (
          <button
            type="button"
            className="text-[11px] text-muted-foreground hover:text-foreground"
            onClick={() => onChange(defaultValue)}
          >
            Reset
          </button>
        ) : null}
      </div>
      <div className="flex h-11 overflow-hidden rounded-md border border-input lg:h-8">
        <input
          type="color"
          value={/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : "#ffffff"}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 w-11 cursor-pointer border-0 bg-transparent p-0 lg:h-8 lg:w-8"
          aria-label={`${label} picker`}
        />
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 rounded-none border-0 font-mono text-xs focus-visible:ring-0 lg:h-8"
        />
      </div>
    </div>
  );
}

function SectionTrigger({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <AccordionTrigger className="min-h-11 py-3 text-[13px] leading-5 hover:no-underline lg:min-h-0 lg:py-2.5">
      <span className="flex items-center gap-2">
        <span className="text-muted-foreground">{icon}</span>
        {children}
      </span>
    </AccordionTrigger>
  );
}

export function GeneratorSidebar() {
  const table = useGeneratorStore((state) => state.table);
  const resize = useGeneratorStore((state) => state.resize);
  const updateCaption = useGeneratorStore((state) => state.updateCaption);
  const updateClassName = useGeneratorStore((state) => state.updateClassName);
  const patchStyles = useGeneratorStore((state) => state.patchStyles);
  const patchExport = useGeneratorStore((state) => state.patchExport);
  const setHasHeaderRow = useGeneratorStore((state) => state.setHasHeaderRow);
  const setHasHeaderColumn = useGeneratorStore((state) => state.setHasHeaderColumn);
  const setHasFooter = useGeneratorStore((state) => state.setHasFooter);
  const applyStylePreset = useGeneratorStore((state) => state.applyStylePreset);
  const setSettingsCollapsed = useGeneratorStore((state) => state.setSettingsCollapsed);
  const styles = table.styles;

  return (
    <aside className="flex min-h-0 w-full flex-col overflow-auto rounded-lg border border-border bg-white shadow-[var(--shadow-panel)] max-lg:h-auto lg:h-full" data-testid="style-sidebar">
      <GeneratorPanelHeader title="Table settings" hideOnMobile icon={<SlidersHorizontal className="size-3.5" aria-hidden="true" />}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              className="hidden text-muted-foreground lg:inline-flex"
              aria-label="Hide table settings"
              data-testid="hide-settings-panel"
              onClick={() => setSettingsCollapsed(true)}
            >
              <PanelLeftClose />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Hide table settings</TooltipContent>
        </Tooltip>
      </GeneratorPanelHeader>
      <div className="space-y-2.5 border-b border-border p-4">
        <Label className="text-[13px]">Presets</Label>
        <div className="grid grid-cols-3 items-stretch gap-2">
          {(Object.keys(STYLE_PRESETS) as StylePresetId[]).map((id) => (
            <PresetPreviewButton
              key={id}
              id={id}
              selected={isPresetActive(styles, id)}
              onSelect={() => applyStylePreset(id)}
            />
          ))}
        </div>
      </div>
      <Accordion type="multiple" defaultValue={["structure", "appearance", "export"]} className="space-y-1 px-4 pb-4">
        <AccordionItem value="structure">
          <SectionTrigger icon={<Columns3 className="size-3.5" />}>Structure</SectionTrigger>
          <AccordionContent className="space-y-3">
            <div className="grid grid-cols-2 items-start gap-2">
              <div className="min-w-0">
                <div className="mb-1.5 flex h-4 items-center gap-1">
                  <Label htmlFor="row-count" className="text-[13px]">
                    Rows
                  </Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        className="inline-flex size-4 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
                        aria-label="Row count includes header and footer rows when those are enabled."
                        aria-describedby="row-count-help"
                      >
                        <Info className="size-3.5" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Includes header and footer rows when enabled.</TooltipContent>
                  </Tooltip>
                </div>
                <p id="row-count-help" className="sr-only">
                  This count includes the header row and footer row when those options are enabled.
                </p>
                <Input
                  id="row-count"
                  type="number"
                  min={1}
                  value={table.rows.length}
                  aria-describedby="row-count-help"
                  onChange={(event) => resize(table.columns.length, Number(event.target.value))}
                />
              </div>
              <div className="min-w-0">
                <div className="mb-1.5 flex h-4 items-center">
                  <Label htmlFor="column-count" className="text-[13px]">
                    Columns
                  </Label>
                </div>
                <Input
                  id="column-count"
                  type="number"
                  min={1}
                  value={table.columns.length}
                  onChange={(event) => resize(Number(event.target.value), table.rows.length)}
                />
              </div>
            </div>
            <ToggleRow label="Header row" checked={table.hasHeaderRow} onCheckedChange={setHasHeaderRow} />
            <ToggleRow label="Header column" checked={table.hasHeaderColumn} onCheckedChange={setHasHeaderColumn} />
            <ToggleRow label="Footer row" checked={table.hasFooter} onCheckedChange={setHasFooter} />
            <div>
              <Label htmlFor="caption" className="mb-1.5">
                Caption
              </Label>
              <Input id="caption" data-testid="caption-input" value={table.caption} onChange={(event) => updateCaption(event.target.value)} />
            </div>
            <div>
              <Label htmlFor="class-name" className="mb-1.5">
                CSS class name
              </Label>
              <Input id="class-name" value={table.className} onChange={(event) => updateClassName(event.target.value)} />
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="layout">
          <SectionTrigger icon={<LayoutTemplate className="size-3.5" />}>Layout</SectionTrigger>
          <AccordionContent className="space-y-3">
            <LengthField
              label="Width"
              value={styles.width.value}
              unit={styles.width.unit}
              onChange={(value, unit) => patchStyles({ width: { value, unit } })}
            />
            <OptionalLengthField
              label="Height"
              value={styles.height}
              onChange={(height) => patchStyles({ height })}
            />
            <OptionalLengthField
              label="Minimum width"
              value={styles.minWidth}
              onChange={(minWidth) => patchStyles({ minWidth })}
            />
            <ToggleRow
              label="Responsive overflow"
              checked={styles.responsiveOverflow}
              onCheckedChange={(responsiveOverflow) => patchStyles({ responsiveOverflow })}
            />
            <div>
              <Label className="mb-1.5">Table layout</Label>
              <Select value={styles.tableLayout} onValueChange={(tableLayout) => patchStyles({ tableLayout: tableLayout as "auto" | "fixed" })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="fixed">Fixed</SelectItem>
                  <SelectItem value="auto">Auto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="appearance">
          <SectionTrigger icon={<Palette className="size-3.5" />}>Appearance</SectionTrigger>
          <AccordionContent className="space-y-3">
            <ColorField label="Header background" value={styles.headerBackground} defaultValue={DEFAULT_STYLES.headerBackground} onChange={(headerBackground) => patchStyles({ headerBackground })} />
            <ColorField label="Header text" value={styles.headerTextColor} defaultValue={DEFAULT_STYLES.headerTextColor} onChange={(headerTextColor) => patchStyles({ headerTextColor })} />
            <ColorField label="Body background" value={styles.bodyBackground} defaultValue={DEFAULT_STYLES.bodyBackground} onChange={(bodyBackground) => patchStyles({ bodyBackground })} />
            <ColorField label="Body text" value={styles.bodyTextColor} defaultValue={DEFAULT_STYLES.bodyTextColor} onChange={(bodyTextColor) => patchStyles({ bodyTextColor })} />
            <ToggleRow
              label="Alternating rows"
              checked={styles.stripedRows}
              onCheckedChange={(stripedRows) => patchStyles({ stripedRows })}
            />
            {styles.stripedRows ? (
              <>
                <ColorField label="Alternate background" value={styles.stripeBackground} defaultValue={DEFAULT_STYLES.stripeBackground} onChange={(stripeBackground) => patchStyles({ stripeBackground })} />
                <ColorField label="Alternate text" value={styles.stripeTextColor} defaultValue={DEFAULT_STYLES.stripeTextColor} onChange={(stripeTextColor) => patchStyles({ stripeTextColor })} />
              </>
            ) : null}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="borders">
          <SectionTrigger icon={<Square className="size-3.5" />}>Borders</SectionTrigger>
          <AccordionContent className="space-y-3">
            <ColorField label="Border color" value={styles.borderColor} defaultValue={DEFAULT_STYLES.borderColor} onChange={(borderColor) => patchStyles({ borderColor })} />
            <LengthField
              label="Border width"
              value={styles.borderWidth.value}
              unit={styles.borderWidth.unit}
              onChange={(value, unit) => patchStyles({ borderWidth: { value, unit } })}
            />
            <div>
              <Label className="mb-1.5">Border style</Label>
              <Select value={styles.borderStyle} onValueChange={(borderStyle) => patchStyles({ borderStyle: borderStyle as typeof styles.borderStyle })}>
                <SelectTrigger data-testid="border-style"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["solid", "dotted", "dashed", "double", "none"].map((style) => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5">Border collapse</Label>
              <Select value={styles.borderCollapse} onValueChange={(borderCollapse) => patchStyles({ borderCollapse: borderCollapse as "collapse" | "separate" })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="collapse">Collapse</SelectItem>
                  <SelectItem value="separate">Separate</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {styles.borderCollapse === "separate" ? (
              <LengthField
                label="Border spacing"
                value={styles.borderSpacing.value}
                unit={styles.borderSpacing.unit}
                onChange={(value, unit) => patchStyles({ borderSpacing: { value, unit } })}
              />
            ) : null}
            <OptionalLengthField
              label="Border radius"
              value={styles.borderRadius}
              onChange={(borderRadius) => patchStyles({ borderRadius })}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="type">
          <SectionTrigger icon={<Type className="size-3.5" />}>Typography and spacing</SectionTrigger>
          <AccordionContent className="space-y-3">
            <div>
              <Label htmlFor="font-family" className="mb-1.5">
                Font family
              </Label>
              <Input id="font-family" value={styles.fontFamily} onChange={(event) => patchStyles({ fontFamily: event.target.value })} />
            </div>
            <LengthField
              label="Font size"
              value={styles.fontSize.value}
              unit={styles.fontSize.unit}
              onChange={(value, unit) => patchStyles({ fontSize: { value, unit } })}
            />
            <div>
              <Label className="mb-1.5">Text alignment</Label>
              <Select value={styles.textAlign} onValueChange={(textAlign) => patchStyles({ textAlign: textAlign as typeof styles.textAlign })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5">Vertical alignment</Label>
              <Select value={styles.verticalAlign} onValueChange={(verticalAlign) => patchStyles({ verticalAlign: verticalAlign as typeof styles.verticalAlign })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="top">Top</SelectItem>
                  <SelectItem value="middle">Middle</SelectItem>
                  <SelectItem value="bottom">Bottom</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5">Font weight</Label>
              <Select value={styles.fontWeight} onValueChange={(fontWeight) => patchStyles({ fontWeight: fontWeight as typeof styles.fontWeight })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="400">Regular</SelectItem>
                  <SelectItem value="500">Medium</SelectItem>
                  <SelectItem value="600">Semibold</SelectItem>
                  <SelectItem value="700">Bold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <LengthField
              label="Horizontal padding"
              value={styles.paddingX.value}
              unit={styles.paddingX.unit}
              onChange={(value, unit) => patchStyles({ paddingX: { value, unit } })}
            />
            <LengthField
              label="Vertical padding"
              value={styles.paddingY.value}
              unit={styles.paddingY.unit}
              onChange={(value, unit) => patchStyles({ paddingY: { value, unit } })}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="caption">
          <SectionTrigger icon={<Type className="size-3.5" />}>Caption</SectionTrigger>
          <AccordionContent className="space-y-3">
            <div>
              <Label className="mb-1.5">Caption alignment</Label>
              <Select value={styles.captionAlign} onValueChange={(captionAlign) => patchStyles({ captionAlign: captionAlign as typeof styles.captionAlign })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-1.5">Caption position</Label>
              <Select value={styles.captionSide} onValueChange={(captionSide) => patchStyles({ captionSide: captionSide as typeof styles.captionSide })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="top">Top</SelectItem>
                  <SelectItem value="bottom">Bottom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="export">
          <SectionTrigger icon={<Download className="size-3.5" />}>Export options</SectionTrigger>
          <AccordionContent className="space-y-3">
            <ToggleRow label="Include CSS" checked={table.export.includeCss} onCheckedChange={(includeCss) => patchExport({ includeCss })} />
            <ToggleRow label="Responsive wrapper" checked={table.export.includeResponsiveWrapper} onCheckedChange={(includeResponsiveWrapper) => patchExport({ includeResponsiveWrapper })} />
            <ToggleRow label="Minify output" checked={table.export.minify} onCheckedChange={(minify) => patchExport({ minify })} />
            <ToggleRow label="Optional attribution" checked={table.export.includeAttribution} onCheckedChange={(includeAttribution) => patchExport({ includeAttribution })} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}

function ToggleRow({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex items-center justify-between gap-3">
      <Label htmlFor={id} className="text-[13px]">
        {label}
      </Label>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

function OptionalLengthField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: CssLength | null;
  onChange: (value: CssLength | null) => void;
}) {
  return (
    <div>
      <Label className="mb-1.5">{label}</Label>
      <div className="grid grid-cols-[1fr_80px] gap-2">
        <Input
          type="number"
          value={value?.value ?? ""}
          placeholder="Auto"
          onChange={(event) => {
            const next = event.target.value;
            if (next === "") {
              onChange(null);
              return;
            }
            onChange({ value: Number(next), unit: value?.unit ?? "px" });
          }}
        />
        <Select
          value={value?.unit ?? "px"}
          onValueChange={(next) => onChange({ value: value?.value ?? 0, unit: next as CssUnit })}
        >
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {UNITS.map((item) => (
              <SelectItem key={item} value={item}>{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function LengthField({
  label,
  value,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  unit: CssUnit;
  onChange: (value: number, unit: CssUnit) => void;
}) {
  return (
    <div>
      <Label className="mb-1.5">{label}</Label>
      <div className="grid grid-cols-[1fr_80px] gap-2">
        <Input type="number" value={value} onChange={(event) => onChange(Number(event.target.value), unit)} />
        <Select value={unit} onValueChange={(next) => onChange(value, next as CssUnit)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {UNITS.map((item) => (
              <SelectItem key={item} value={item}>{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

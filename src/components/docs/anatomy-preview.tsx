import { type MouseEvent } from "react";
import { cn } from "cn";
import {
  ANATOMY_BODY,
  ANATOMY_CAPTION,
  ANATOMY_FOOTER,
  ANATOMY_HEADERS,
  type AnatomyElement,
} from "@/lib/content/anatomy-example";

const sectionFrame =
  "outline outline-offset-[-1px] motion-safe:transition-[outline-color]";

function SelectionFrame({
  active,
  handles = false,
}: {
  active: boolean;
  handles?: boolean;
}) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute inset-0 z-10 rounded-[2px] outline outline-brand/90 outline-offset-[-1px] motion-safe:transition-opacity",
        active ? "opacity-100" : "opacity-0",
      )}
      aria-hidden="true"
    >
      {handles ? (
        <>
          <span className="absolute top-0 left-0 size-1.5 bg-brand" />
          <span className="absolute top-0 right-0 size-1.5 bg-brand" />
          <span className="absolute bottom-0 left-0 size-1.5 bg-brand" />
          <span className="absolute right-0 bottom-0 size-1.5 bg-brand" />
        </>
      ) : null}
    </span>
  );
}

export function AnatomyPreview({
  highlight,
  compact = false,
  interactive = false,
  onSelect,
  onPreview,
}: {
  highlight: AnatomyElement | null;
  compact?: boolean;
  interactive?: boolean;
  onSelect?: (element: AnatomyElement) => void;
  onPreview?: (element: AnatomyElement | null) => void;
}) {
  const tableOn = highlight === "table";
  const captionOn = highlight === "caption";
  const headOn = highlight === "thead";
  const bodyOn = highlight === "tbody";
  const footOn = highlight === "tfoot";
  const rowOn = highlight === "tr";
  const thOn = highlight === "th";
  const tdOn = highlight === "td";
  const colOn = highlight === "col";
  const groupOn = highlight === "colgroup";
  const colspanOn = highlight === "colspan";
  const rowspanOn = highlight === "rowspan";
  const selectable = interactive && Boolean(onSelect);

  function readPart(event: MouseEvent<HTMLElement>): AnatomyElement | null {
    const node = (event.target as HTMLElement | null)?.closest("[data-anatomy]");
    const value = node?.getAttribute("data-anatomy");
    return value ? (value as AnatomyElement) : null;
  }

  return (
    <div
      className="anatomy-diagram relative min-w-0 p-1"
      onClick={(event) => {
        const part = readPart(event);
        if (part) onSelect?.(part);
      }}
      onMouseOver={(event) => {
        const part = readPart(event);
        if (part) onPreview?.(part);
      }}
      onMouseLeave={() => onPreview?.(null)}
    >
      <div
        className={cn("relative min-w-0 rounded-md p-1 motion-safe:transition-colors", tableOn && "bg-brand/[0.04]")}
        data-anatomy="table"
      >
        <SelectionFrame active={tableOn} handles />
        {tableOn ? (
          <p className="pointer-events-none absolute -top-2 left-2 z-20 rounded-sm bg-white px-1 font-mono text-[10px] font-medium text-brand-dark">
            {"<table>"}
          </p>
        ) : null}
        <div className="min-w-0 max-lg:overflow-x-auto">
          <table className="w-full table-fixed border-collapse text-left">
            <caption
              className={cn(
                "relative mb-2 caption-top px-1 py-1 text-left text-[13px] font-medium text-foreground",
                selectable && "cursor-pointer",
                captionOn && "bg-brand-soft text-brand-dark",
              )}
              data-anatomy="caption"
            >
              {ANATOMY_CAPTION}
              <SelectionFrame active={captionOn} />
            </caption>
            <colgroup>
              <col className={cn("w-1/3", (colOn || groupOn) && "bg-brand-soft/80")} />
              <col className={cn("w-1/3", groupOn && "bg-brand-soft/45")} />
              <col className={cn("w-1/3", groupOn && "bg-brand-soft/45")} />
            </colgroup>
            <thead
              className={cn(
                "relative bg-[#202124] text-white",
                sectionFrame,
                headOn ? "bg-brand-action outline-brand/90" : "outline-transparent",
              )}
              data-anatomy="thead"
            >
              <tr>
                {ANATOMY_HEADERS.map((label, index) => (
                  <th
                    key={label}
                    scope="col"
                    data-anatomy="th"
                    className={cn(
                      "relative w-1/3 px-3 py-2.5 text-[12px] font-medium",
                      selectable && "cursor-pointer",
                      ((thOn && index === 0) || (colspanOn && index < 2)) && "bg-brand",
                      colOn && index === 0 && "bg-brand/35",
                      groupOn && "bg-brand/25",
                      compact && "px-2.5 py-2",
                    )}
                  >
                    {colspanOn && index === 1 ? "Details" : label}
                    <SelectionFrame active={thOn && index === 0} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody
              className={cn(
                "relative text-[12px]",
                sectionFrame,
                bodyOn ? "bg-brand-soft/70 outline-brand/90" : "outline-transparent",
              )}
              data-anatomy="tbody"
            >
              {ANATOMY_BODY.map((row, rowIndex) => (
                <tr
                  key={row[0]}
                  data-anatomy={rowIndex === 0 ? "tr" : undefined}
                  className={cn(
                    "relative border-t border-border",
                    rowIndex === 1 && "bg-[#f7f8fa]",
                    ((rowOn && rowIndex === 0) || (rowspanOn && rowIndex === 0)) && "bg-brand-soft",
                    rowIndex === 0 && sectionFrame,
                    rowIndex === 0 && rowOn ? "outline-brand/90" : rowIndex === 0 && "outline-transparent",
                  )}
                >
                  {row.map((value, columnIndex) => {
                    const hideForRowspan = rowspanOn && rowIndex === 1 && columnIndex === 0;
                    const highlightCell =
                      (tdOn && rowIndex === 0 && columnIndex === 0) ||
                      (rowspanOn && rowIndex === 0 && columnIndex === 0);
                    return (
                      <td
                        key={`${rowIndex}-${columnIndex}`}
                        data-anatomy="td"
                        className={cn(
                          "relative px-3 py-2.5",
                          selectable && "cursor-pointer",
                          columnIndex && "border-l border-border",
                          compact && "px-2.5 py-2",
                          columnIndex === 2 && "text-right tabular-nums",
                          highlightCell && "z-10 bg-brand-soft",
                          colOn && columnIndex === 0 && "bg-brand-soft/70",
                        )}
                      >
                        {rowIndex === 0 && columnIndex === 0 && selectable ? (
                          <button
                            type="button"
                            className="absolute inset-y-1.5 left-1 w-1 rounded-full bg-zinc-300 hover:bg-brand focus-visible:bg-brand"
                            aria-label="Select table row"
                            data-anatomy="tr"
                          />
                        ) : null}
                        {hideForRowspan ? "" : value}
                        <SelectionFrame active={tdOn && rowIndex === 0 && columnIndex === 0} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
            <tfoot
              className={cn(
                "relative border-t border-border text-[12px] font-medium",
                sectionFrame,
                footOn ? "bg-brand-soft outline-brand/90" : "outline-transparent",
              )}
              data-anatomy="tfoot"
            >
              <tr>
                <th scope="row" colSpan={2} className="relative px-3 py-2.5 text-left font-medium">
                  {ANATOMY_FOOTER.label}
                </th>
                <td
                  className="relative border-l border-border px-3 py-2.5 text-right tabular-nums"
                  data-testid="anatomy-total"
                >
                  {ANATOMY_FOOTER.value}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        {(groupOn || colOn) && (
          <p className="mt-2 font-mono text-[11px] text-brand-dark">
            {colOn ? "<col> styles a column, not a cell." : "<colgroup> groups columns for styling."}
          </p>
        )}
      </div>
    </div>
  );
}

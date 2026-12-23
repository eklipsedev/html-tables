import { useId } from "react";
import { cn } from "cn";
import type { TagSlug } from "@/lib/content/tag-catalog";

const COLS = [14, 42, 70];
const HEADER_Y = 18;
const BODY_Y = [32, 46];
const FOOTER_Y = 60;
const CELL_W = 26;
const CELL_H = 12;
const ROW_H = 14;

function Stroke({ x, y, w = 14 }: { x: number; y: number; w?: number }) {
  return <rect x={x} y={y} width={w} height={2} rx="1" fill="#c4c9d2" />;
}

export function MiniTableDiagram({
  highlight,
  className,
}: {
  highlight: TagSlug;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const all = highlight === "table";
  const caption = highlight === "caption";
  const thead = highlight === "thead";
  const tbody = highlight === "tbody";
  const tfoot = highlight === "tfoot";
  const tr = highlight === "tr";
  const th = highlight === "th";
  const td = highlight === "td";
  const colgroup = highlight === "colgroup";
  const col = highlight === "col";

  return (
    <svg
      viewBox="0 0 116 92"
      className={cn(
        "reference-card__illustration h-auto w-[108px] shrink-0 self-start sm:w-[116px]",
        className,
      )}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0.5" y="0.5" width="115" height="91" rx="7" fill="#fff" stroke="#e2e4e9" />
      <rect
        x="8"
        y="8"
        width="48"
        height="6"
        rx="1.5"
        fill={caption ? "#fecaca" : "#e8eaef"}
        stroke={caption ? "#ef4444" : "transparent"}
      />
      {all ? (
        <rect x="8" y="16" width="100" height="68" rx="3" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.25" />
      ) : null}
      {COLS.map((x, index) => {
        const headActive = thead || (th && index === 0) || all;
        return (
          <rect
            key={`h-${x}`}
            x={x}
            y={HEADER_Y}
            width={CELL_W}
            height={CELL_H}
            fill={headActive ? (th && index === 0 ? "#ef4444" : thead || all ? "#3f3f46" : "#202124") : "#202124"}
            stroke={th && index === 0 ? "#ef4444" : "#202124"}
          />
        );
      })}
      {thead ? (
        <rect x="14" y={HEADER_Y} width="82" height={CELL_H} fill="none" stroke="#ef4444" strokeWidth="1.25" />
      ) : null}
      {BODY_Y.map((y, rowIndex) =>
        COLS.map((x, columnIndex) => {
          const rowActive = tr && rowIndex === 0;
          const cellActive = td && rowIndex === 0 && columnIndex === 1;
          const bodyActive = tbody || all;
          const colActive = col && columnIndex === 0;
          const groupActive = colgroup && columnIndex < 2;
          return (
            <rect
              key={`${y}-${x}`}
              x={x}
              y={y}
              width={CELL_W}
              height={CELL_H}
              fill={
                cellActive || rowActive
                  ? "#fecaca"
                  : bodyActive
                    ? "#fee2e2"
                    : colActive || groupActive
                      ? "#fecaca"
                      : "#fff"
              }
              stroke="#e2e4e9"
            />
          );
        }),
      )}
      {COLS.map((x) => (
        <rect
          key={`f-${x}`}
          x={x}
          y={FOOTER_Y}
          width={CELL_W}
          height={CELL_H}
          fill={tfoot || all ? "#fecaca" : "#f4f4f5"}
          stroke={tfoot ? "#ef4444" : "#e2e4e9"}
        />
      ))}
      {COLS.map((x, index) => (
        <g key={`s-${x}`}>
          <Stroke x={x + 4} y={HEADER_Y + 5} w={index === 0 ? 16 : 12} />
          <Stroke x={x + 4} y={BODY_Y[0]! + 5} w={index === 2 ? 8 : 14} />
          <Stroke x={x + 4} y={BODY_Y[1]! + 5} w={index === 2 ? 8 : 12} />
          <Stroke x={x + 4} y={FOOTER_Y + 5} w={index === 2 ? 8 : 16} />
        </g>
      ))}
      {tr ? <rect x="14" y={BODY_Y[0]} width="82" height={CELL_H} fill="none" stroke="#ef4444" strokeWidth="1.25" /> : null}
      {td ? (
        <rect x={COLS[1]} y={BODY_Y[0]} width={CELL_W} height={CELL_H} fill="none" stroke="#ef4444" strokeWidth="1.25" />
      ) : null}
      {col ? (
        <rect x={COLS[0]} y={HEADER_Y} width={CELL_W} height={FOOTER_Y + CELL_H - HEADER_Y} fill="none" stroke="#ef4444" strokeWidth="1.25" />
      ) : null}
      {colgroup ? (
        <rect
          x={COLS[0]}
          y={HEADER_Y}
          width={CELL_W * 2 + (COLS[1]! - COLS[0]! - CELL_W)}
          height={FOOTER_Y + CELL_H - HEADER_Y}
          fill="none"
          stroke="#ef4444"
          strokeWidth="1.25"
        />
      ) : null}
      {tbody ? (
        <rect
          x="14"
          y={BODY_Y[0]}
          width="82"
          height={ROW_H + CELL_H}
          fill="none"
          stroke="#ef4444"
          strokeWidth="1.25"
        />
      ) : null}
      <defs>
        <clipPath id={`mini-${uid}`}>
          <rect x="0" y="0" width="116" height="92" rx="7" />
        </clipPath>
      </defs>
    </svg>
  );
}

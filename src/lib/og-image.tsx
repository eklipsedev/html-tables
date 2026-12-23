import { ImageResponse } from "next/og";
import type { OgVisual } from "./og-visual";

export type { OgVisual } from "./og-visual";
export { visualForArticleSlug } from "./og-visual";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
export const ICON_SIZE = 192;
export const APPLE_ICON_SIZE = 180;

const TABLE_ICON_PATH =
  "M14.8 15.4H21.2V29H14.8V15.4ZM23.7 29H30V15.4H23.7V29ZM30 7H6V13.2H30V7ZM6 29H12.3V15.4H6V29Z";

const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

export function createOgImage({
  eyebrow,
  title,
  description,
  visual = "generator",
  token = "table",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  visual?: OgVisual;
  token?: string;
}) {
  const titleSize = title.length > 72 ? 40 : title.length > 52 ? 46 : title.length > 34 ? 54 : 62;
  const blurb = description && description.length > 96 ? `${description.slice(0, 95).replace(/\s+\S*$/, "")}…` : description;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#f7f8fa",
          color: "#171719",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: 620,
            backgroundImage:
              "linear-gradient(to right, rgba(226,228,233,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,228,233,0.9) 1px, transparent 1px)",
            backgroundSize: "32px 28px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 280,
            bottom: 0,
            width: 360,
            backgroundImage: "linear-gradient(to right, #f7f8fa, rgba(247,248,250,0))",
          }}
        />
        <div style={{ width: 14, height: "100%", backgroundColor: "#ef4444" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 640,
            padding: "48px 28px 44px 52px",
            height: "100%",
          }}
        >
          <BrandMark />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 18,
                color: "#b91c1c",
                fontWeight: 600,
                letterSpacing: 0.8,
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                fontSize: titleSize,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: -1.6,
              }}
            >
              {title}
            </div>
            {blurb ? (
              <div
                style={{
                  marginTop: 18,
                  fontSize: 24,
                  color: "#60646c",
                  lineHeight: 1.35,
                }}
              >
                {blurb}
              </div>
            ) : null}
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ fontSize: 20, color: "#60646c" }}>www.htmltables.io</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            height: "100%",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <OgArt visual={visual} token={token} />
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

function BrandMark() {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div
        style={{
          display: "flex",
          width: 44,
          height: 44,
          borderRadius: 10,
          backgroundColor: "#ef4444",
          alignItems: "center",
          justifyContent: "center",
          marginRight: 14,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 36 36">
          <path d={TABLE_ICON_PATH} fill="white" />
        </svg>
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.4 }}>HTML Tables</div>
    </div>
  );
}

function OgArt({ visual, token }: { visual: OgVisual; token: string }) {
  if (visual === "code") return <CodeCard />;
  if (visual === "merge") return <TableCard kind="merge" />;
  if (visual === "sticky") return <TableCard kind="sticky" />;
  if (visual === "style") return <TableCard kind="style" />;
  if (visual === "tag") return <TagCard token={token} />;
  if (visual === "faq") return <TableCard kind="faq" />;
  if (visual === "converter") return <TableCard kind="converter" />;
  return <TableCard kind="generator" />;
}

function TableCard({
  kind,
}: {
  kind: "generator" | "sticky" | "merge" | "style" | "faq" | "converter";
}) {
  const rotated = kind !== "sticky";
  return (
    <div
      style={{
        position: "absolute",
        top: kind === "sticky" ? 86 : 108,
        right: kind === "sticky" ? 36 : 8,
        width: 460,
        display: "flex",
        flexDirection: "column",
        transform: rotated ? "rotate(-7deg)" : "rotate(-3deg)",
      }}
    >
      <MiniTable kind={kind} />
      {kind === "converter" ? (
        <div
          style={{
            marginTop: 14,
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            backgroundColor: "white",
            border: "1px solid #e2e4e9",
            borderRadius: 8,
            padding: "8px 12px",
            fontFamily: MONO,
            fontSize: 16,
            color: "#60646c",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 99,
              backgroundColor: "#ef4444",
              marginRight: 8,
            }}
          />
          Paste
        </div>
      ) : null}
      {kind === "style" ? (
        <div
          style={{
            marginTop: 14,
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            backgroundColor: "white",
            border: "1px solid #e2e4e9",
            borderRadius: 8,
            padding: "8px 12px",
          }}
        >
          <Swatch color="#202124" />
          <Swatch color="#ef4444" />
          <Swatch color="#ffffff" />
          <div
            style={{
              marginLeft: 8,
              backgroundColor: "#fef2f2",
              color: "#b91c1c",
              fontFamily: MONO,
              fontSize: 14,
              padding: "2px 6px",
              borderRadius: 4,
            }}
          >
            Dark header
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Swatch({ color }: { color: string }) {
  return (
    <div
      style={{
        width: 16,
        height: 16,
        borderRadius: 4,
        backgroundColor: color,
        border: "1px solid #e2e4e9",
        marginRight: 6,
      }}
    />
  );
}

function MiniTable({
  kind,
}: {
  kind: "generator" | "sticky" | "merge" | "style" | "faq" | "converter";
}) {
  const header = kind === "faq" ? ["Question", "Answer"] : kind === "style" ? ["Name", "Type", "Qty"] : ["Product", "Price", "Stock"];
  const rows =
    kind === "faq"
      ? [
          ["Layout?", "No"],
          ["Data?", "Yes"],
        ]
      : kind === "converter"
        ? [
            ["Keyboard", "$129", "24"],
            ["Mouse", "$59", "48"],
            ["USB-C Hub", "$79", "16"],
          ]
        : [
            ["Keyboard", "$129", "24"],
            ["Mouse", "$59", "48"],
            ["Hub", "$79", "16"],
          ];
  const colWidth = kind === "faq" ? 200 : 140;
  const headerBg = kind === "sticky" || kind === "style" ? "#d92d36" : "#202124";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
        border: "1px solid #e2e4e9",
        borderRadius: 12,
        overflow: "hidden",
        width: colWidth * header.length,
      }}
    >
      {kind === "merge" ? <MergeTable /> : (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex" }}>
            {header.map((label, index) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  width: colWidth,
                  height: 48,
                  alignItems: "center",
                  paddingLeft: 14,
                  paddingRight: 14,
                  backgroundColor: headerBg,
                  color: "white",
                  fontSize: 18,
                  fontWeight: 600,
                  borderLeft: index ? "1px solid rgba(255,255,255,0.18)" : "0px solid #202124",
                }}
              >
                {label}
              </div>
            ))}
          </div>
          {rows.map((row, rowIndex) => (
            <div key={row.join("-")} style={{ display: "flex" }}>
              {row.map((cell, columnIndex) => {
                    const selected =
                  (kind === "generator" || kind === "converter") && rowIndex === 0 && columnIndex < 2;
                const faded = kind === "sticky" && rowIndex === 2;
                return (
                  <div
                    key={`${cell}-${columnIndex}`}
                    style={{
                      display: "flex",
                      width: colWidth,
                      height: 46,
                      alignItems: "center",
                      paddingLeft: 14,
                      paddingRight: 14,
                      fontSize: 18,
                      color: faded ? "rgba(23,23,25,0.4)" : "#171719",
                      backgroundColor: selected ? "#fef2f2" : rowIndex === 1 && kind !== "sticky" ? "#f7f8fa" : "white",
                      borderTop: selected ? "2px solid #ef4444" : "1px solid #e2e4e9",
                      borderBottom: selected ? "2px solid #ef4444" : "0px solid #e2e4e9",
                      borderLeft: selected && columnIndex === 0 ? "2px solid #ef4444" : columnIndex ? "1px solid #e2e4e9" : "0px solid #e2e4e9",
                      borderRight: selected && columnIndex === 1 ? "2px solid #ef4444" : "0px solid #e2e4e9",
                    }}
                  >
                    {cell}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MergeTable() {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: 420 }}>
      <div
        style={{
          display: "flex",
          marginBottom: 10,
          marginLeft: 8,
          backgroundColor: "white",
          color: "#b91c1c",
          fontFamily: MONO,
          fontSize: 16,
          padding: "4px 8px",
          borderRadius: 4,
          border: "1px solid #e2e4e9",
          width: 132,
        }}
      >
        {`colspan="2"`}
      </div>
      <div style={{ display: "flex" }}>
        <div
          style={{
            display: "flex",
            width: 280,
            height: 52,
            alignItems: "center",
            paddingLeft: 14,
            backgroundColor: "#fef2f2",
            borderTop: "2px solid #ef4444",
            borderBottom: "2px solid #ef4444",
            borderLeft: "2px solid #ef4444",
            borderRight: "2px solid #ef4444",
            fontSize: 18,
            fontWeight: 600,
          }}
        >
          Contact
        </div>
        <div
          style={{
            display: "flex",
            width: 140,
            height: 52,
            alignItems: "center",
            paddingLeft: 14,
            backgroundColor: "#202124",
            color: "white",
            fontSize: 18,
            fontWeight: 600,
          }}
        >
          Qty
        </div>
      </div>
      {[
        ["Ada", "Email", "2"],
        ["Lin", "Phone", "1"],
      ].map((row, rowIndex) => (
        <div key={row[0]} style={{ display: "flex" }}>
          {row.map((cell, columnIndex) => (
            <div
              key={`${cell}-${columnIndex}`}
              style={{
                display: "flex",
                width: 140,
                height: 46,
                alignItems: "center",
                paddingLeft: 14,
                fontSize: 18,
                borderTop: "1px solid #e2e4e9",
                borderLeft: columnIndex ? "1px solid #e2e4e9" : "0px solid #e2e4e9",
                backgroundColor: rowIndex === 1 ? "#f7f8fa" : "white",
              }}
            >
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function TagCard({ token }: { token: string }) {
  const name = token.replace(/[<>]/g, "");
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, display: "flex" }}>
      <div
        style={{
          position: "absolute",
          top: 78,
          right: 8,
          display: "flex",
          fontFamily: MONO,
          fontSize: 84,
          fontWeight: 600,
          color: "rgba(23,23,25,0.10)",
          letterSpacing: -2,
        }}
      >
        <span>{"<"}</span>
        <span>{name}</span>
        <span>{">"}</span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 210,
          right: 72,
          width: 220,
          height: 88,
          borderRadius: 4,
          border: "3px solid #ef4444",
          backgroundColor: "rgba(239,68,68,0.08)",
        }}
      />
      <div style={{ position: "absolute", top: 207, right: 288, width: 8, height: 8, backgroundColor: "#ef4444" }} />
      <div style={{ position: "absolute", top: 207, right: 69, width: 8, height: 8, backgroundColor: "#ef4444" }} />
      <div style={{ position: "absolute", top: 294, right: 288, width: 8, height: 8, backgroundColor: "#ef4444" }} />
      <div style={{ position: "absolute", top: 294, right: 69, width: 8, height: 8, backgroundColor: "#ef4444" }} />
      <div
        style={{
          position: "absolute",
          top: 318,
          right: 168,
          width: 120,
          height: 48,
          borderRadius: 4,
          border: "2px solid rgba(239,68,68,0.45)",
          backgroundColor: "rgba(255,255,255,0.35)",
        }}
      />
    </div>
  );
}

function CodeCard() {
  const lines = [
    { indent: 0, value: "\u003ctable\u003e" },
    { indent: 1, value: "\u003ccaption\u003eInventory\u003c/caption\u003e" },
    { indent: 1, value: "\u003cthead\u003e" },
    { indent: 2, value: "\u003ctr\u003e" },
    { indent: 3, value: "\u003cth\u003eProduct\u003c/th\u003e" },
    { indent: 1, value: "\u003ctbody\u003e" },
    { indent: 2, value: "\u003ctr\u003e" },
    { indent: 3, value: "\u003ctd\u003eKeyboard\u003c/td\u003e" },
  ];
  return (
    <div
      style={{
        position: "absolute",
        top: 92,
        right: -24,
        width: 470,
        height: 460,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#18181b",
        borderRadius: 16,
        padding: "28px 24px 24px 28px",
        transform: "rotate(-6deg)",
      }}
    >
      {lines.map((line) => (
        <div
          key={line.indent + line.value}
          style={{
            display: "flex",
            marginLeft: line.indent * 22,
            color: "#fca5a5",
            fontSize: 22,
            fontFamily: MONO,
            lineHeight: 1.55,
          }}
        >
          {line.value}
        </div>
      ))}
      <div
        style={{
          marginTop: "auto",
          marginLeft: "auto",
          display: "flex",
          backgroundColor: "#d92d36",
          color: "white",
          fontSize: 16,
          fontWeight: 600,
          borderRadius: 8,
          padding: "8px 14px",
        }}
      >
        Copy HTML
      </div>
    </div>
  );
}

export function createAppIcon(size: number) {
  const glyph = Math.round(size * 0.62);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ef4444",
        }}
      >
        <svg width={glyph} height={glyph} viewBox="0 0 36 36">
          <path d={TABLE_ICON_PATH} fill="white" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}

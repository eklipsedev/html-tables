import { describe, expect, it } from "vitest";
import { parseLegacyTableHtml, tableFromLegacyHtml } from "./legacy-storage";

describe("legacy Webflow generator storage", () => {
  const html = `<div class="table_component" role="region"><table><caption>Inventory</caption><thead><tr><th>Product</th><th>Price</th></tr></thead><tbody><tr><td><strong>Keyboard</strong></td><td>$129</td></tr></tbody></table></div>`;

  it("parses verified tableCode HTML", () => {
    const parsed = parseLegacyTableHtml(html);
    expect(parsed?.caption).toBe("Inventory");
    expect(parsed?.header).toBe(true);
    expect(parsed?.rows[1]?.[0]).toContain("Keyboard");
  });

  it("maps legacy HTML and styles into the current table model", () => {
    const table = tableFromLegacyHtml(
      html,
      { CLASS_NAME_INPUT: "table_component", HEADER_BG_COLOR_INPUT: "#111111", CELL_PADDING_INPUT: "8", CELL_PADDING_DROPDOWN: "px" },
      { autosave: true, generateCSS: true, minifyCode: false, stripes: true },
    );
    expect(table?.caption).toBe("Inventory");
    expect(table?.rows[1]?.cells[0]?.content.text).toBe("Keyboard");
    expect(table?.rows[1]?.cells[0]?.content.marks).toContain("bold");
    expect(table?.styles.headerBackground).toBe("#111111");
    expect(table?.styles.stripedRows).toBe(true);
    expect(table?.sourceKind).toBe("restored");
  });
});

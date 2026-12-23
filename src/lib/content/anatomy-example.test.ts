import { describe, expect, it } from "vitest";
import { ANATOMY_ELEMENTS, ANATOMY_FOOTER, ANATOMY_HTML } from "./anatomy-example";
import { createProductInventoryExample } from "./examples";
import { generateHtml } from "@/lib/table-engine";

describe("anatomy example", () => {
  it("places the total under the stock column with a two-column label", () => {
    expect(ANATOMY_HTML).toContain('<th scope="row" colspan="2">Total stock</th>');
    expect(ANATOMY_HTML).toContain("<td>88</td>");
    expect(ANATOMY_HTML).not.toContain('<td colspan="2">88</td>');
    expect(ANATOMY_FOOTER.value).toBe("88");
  });

  it("orders selectors from structure through rows then columns", () => {
    expect(ANATOMY_ELEMENTS).toEqual([
      "table",
      "caption",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "th",
      "td",
      "colgroup",
      "col",
    ]);
  });

  it("keeps generator inventory data aligned even when footer cells are td", () => {
    const html = generateHtml(createProductInventoryExample());
    expect(html).toContain('colspan="2"');
    expect(html).toContain("88");
    expect(html.indexOf("Total stock")).toBeLessThan(html.indexOf("88"));
  });
});

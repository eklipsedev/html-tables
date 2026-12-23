import { describe, expect, it } from "vitest";
import { highlightCode } from "./highlight";

describe("syntax highlighting", () => {
  it("keeps original source available and marks highlighted lines", async () => {
    const html = await highlightCode("html {\n  color: red;\n}", "css", { highlightLines: [2] });
    expect(html).toContain("data-line");
    expect(html).toContain("line-highlighted");
    expect(html).not.toContain("color: red; data-line");
  });
});

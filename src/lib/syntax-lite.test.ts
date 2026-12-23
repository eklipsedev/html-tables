import { describe, expect, it } from "vitest";
import { highlightLite } from "./syntax-lite";

describe("syntax-lite", () => {
  it("highlights HTML tags without executing markup", () => {
    const html = highlightLite(`<table class="grid">`, "html");
    expect(html).toContain("syntax-tag");
    expect(html).toContain("&lt;");
    expect(html).toContain("table");
    expect(html).not.toContain("<table class");
  });
});

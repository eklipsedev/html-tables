import { describe, expect, it } from "vitest";
import { uniqueHeadingId } from "./heading-id";

describe("heading ids", () => {
  it("keeps stable unique slugs", () => {
    const used = new Set<string>();
    expect(uniqueHeadingId("Use layout CSS, not a table", used)).toBe("use-layout-css-not-a-table");
    expect(uniqueHeadingId("Use layout CSS, not a table", used)).toBe("use-layout-css-not-a-table-2");
  });
});

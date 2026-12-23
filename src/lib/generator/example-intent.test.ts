import { describe, expect, it } from "vitest";
import { decideExampleLoad } from "./example-intent";

describe("open in generator", () => {
  const untouched = ["default", "sample"];

  it("loads an example over an untouched table", () => {
    expect(
      decideExampleLoad({
        exampleId: "tag-table",
        exampleSerialized: "example",
        currentSerialized: "sample",
        untouchedSerialized: untouched,
        appliedExampleId: null,
      }),
    ).toBe("load");
  });

  it("prompts before replacing a visitor table", () => {
    expect(
      decideExampleLoad({
        exampleId: "tag-table",
        exampleSerialized: "example",
        currentSerialized: "visitor-work",
        untouchedSerialized: untouched,
        appliedExampleId: null,
      }),
    ).toBe("prompt");
  });

  it("does not reapply the same example after the visitor already handled it", () => {
    expect(
      decideExampleLoad({
        exampleId: "tag-table",
        exampleSerialized: "example",
        currentSerialized: "visitor-work",
        untouchedSerialized: untouched,
        appliedExampleId: "tag-table",
      }),
    ).toBe("skip");
  });

  it("skips when the current table is already the example", () => {
    expect(
      decideExampleLoad({
        exampleId: "tag-table",
        exampleSerialized: "example",
        currentSerialized: "example",
        untouchedSerialized: untouched,
        appliedExampleId: null,
      }),
    ).toBe("skip");
  });
});

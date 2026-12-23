import { describe, expect, it } from "vitest";
import { parseLineHighlights, shouldShowLineNumbers } from "./line-highlights";

describe("line highlights", () => {
  it("parses comma and range lists", () => {
    expect(parseLineHighlights("2,5-7")).toEqual([2, 5, 6, 7]);
    expect(parseLineHighlights([3, 1, 3])).toEqual([1, 3]);
  });

  it("hides line numbers on short snippets unless forced", () => {
    expect(shouldShowLineNumbers("a\nb\nc")).toBe(false);
    expect(shouldShowLineNumbers("a\nb\nc\nd\ne")).toBe(true);
    expect(shouldShowLineNumbers("a\nb", true)).toBe(true);
    expect(shouldShowLineNumbers("a\nb\nc\nd\ne\nf", false)).toBe(false);
  });
});

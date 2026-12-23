import { describe, expect, it } from "vitest";
import { isPublicProductionHost, shouldIndexSite } from "./site";

describe("indexing hosts", () => {
  it("indexes only the public production hostname", () => {
    expect(isPublicProductionHost("www.htmltables.io")).toBe(true);
    expect(isPublicProductionHost("htmltables.io")).toBe(true);
    expect(isPublicProductionHost("html-tables-alpha-bay.vercel.app")).toBe(false);
    expect(isPublicProductionHost("html-tables-git-main.vercel.app")).toBe(false);
    expect(shouldIndexSite()).toBe(false);
    expect(shouldIndexSite("www.htmltables.io")).toBe(true);
    expect(shouldIndexSite("html-tables-alpha-bay.vercel.app")).toBe(false);
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import { isPublicProductionHost, shouldIndexSite, shouldLoadGoogleAnalytics } from "./site";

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

describe("Google Analytics loading", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("loads only on Vercel production", () => {
    vi.stubEnv("VERCEL_ENV", "production");
    expect(shouldLoadGoogleAnalytics()).toBe(true);
  });

  it("does not load on Vercel preview", () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NODE_ENV", "production");
    expect(shouldLoadGoogleAnalytics()).toBe(false);
  });
});

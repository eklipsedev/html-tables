import { expect, test } from "@playwright/test";

test.describe("article reading experience", () => {
  test("youtube guide uses a single excerpt and padded code", async ({ page }) => {
    await page.goto("/blog/how-to-put-two-youtube-videos-side-by-side-in-html");
    await expect(page.getByRole("heading", { level: 1, name: /YouTube Videos Side by Side/i })).toBeVisible();
    const excerpt = page.getByText("Place two embeds in a CSS grid or flex row, and stack them on small screens.");
    await expect(excerpt).toHaveCount(1);
    const code = page.getByTestId("code-block").first();
    await expect(code.locator(".shiki")).toHaveCSS("padding-left", "24px");
    await expect(page.getByTestId("interactive-example")).toBeVisible();
    await page.getByRole("tab", { name: "HTML" }).click();
    await expect(page.getByTestId("interactive-example").getByTestId("copy-source")).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Blog guides" }).getByRole("link", { name: /YouTube/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("sticky header article keeps the generator example", async ({ page }) => {
    await page.goto("/blog/creating-a-sticky-header-for-html-tables");
    await expect(page.getByTestId("interactive-example")).toBeVisible();
    await expect(page.getByRole("link", { name: "Open in Generator" })).toBeVisible();
    await expect(page.getByRole("button", { name: "On this page" })).toBeVisible();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator("aside").getByTestId("docs-toc")).toBeVisible();
    await expect(page.getByRole("navigation", { name: "On this page" }).getByText("Give the header a solid background")).toHaveCount(0);
  });
});

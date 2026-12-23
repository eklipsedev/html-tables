import { expect, test } from "@playwright/test";

test.describe("branded collection pages", () => {
  test("attributes index and detail", async ({ page }) => {
    await page.goto("/attributes");
    await expect(page.getByRole("heading", { name: "HTML Table Attributes", exact: true })).toBeVisible();
    await expect(page.getByTestId("attribute-card-colspan")).toBeVisible();
    await page.getByTestId("attribute-card-rowspan").click();
    await expect(page).toHaveURL(/\/attributes\/rowspan/);
    await expect(page.getByRole("heading", { name: /rowspan/i })).toBeVisible();
    await expect(page.getByTestId("docs-sidebar").getByRole("link", { name: "rowspan" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("properties, blog, and faq listings", async ({ page }) => {
    await page.goto("/properties");
    await expect(page.getByRole("heading", { name: "CSS Properties", exact: true })).toBeVisible();
    await page.getByTestId("property-card-background-color").click();
    await expect(page).toHaveURL(/\/properties\/background-color/);

    await page.goto("/blog");
    await expect(page.getByRole("heading", { name: "Blog and Guides", exact: true })).toBeVisible();
    await expect(page.getByTestId("article-card-beginners-guide-to-html-tables")).toBeVisible();
    await page.getByRole("link", { name: /Beginner's Guide/i }).first().click();
    await expect(page).toHaveURL(/\/blog\/beginners-guide-to-html-tables/);
    await expect(page.getByRole("heading", { name: /Beginner's Guide/i })).toBeVisible();

    await page.goto("/faq");
    await expect(page.getByRole("heading", { name: "Frequently asked questions", exact: true })).toBeVisible();
    await page.getByTestId("faq-card-what-are-html-tables-used-for").click();
    await expect(page.getByRole("heading", { name: /What are HTML tables used for/i })).toBeVisible();
  });
});

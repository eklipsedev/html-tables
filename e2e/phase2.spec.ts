import { expect, test } from "@playwright/test";

test("contact page has no form", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("heading", { name: "Get in touch" })).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.getByText("no public contact inbox")).toBeVisible();
});

test("csv converter reuses the generator", async ({ page }) => {
  await page.goto("/convert/csv-to-html-table");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByTestId("converter-title")).toHaveText("CSV to HTML Table");
  await expect(page.getByTestId("generator")).toBeVisible();
  await page.getByTestId("import-data").click();
  await page.getByTestId("paste-data").fill("Name,Role\nAda,Engineer");
  await page.getByTestId("confirm-import").click();
  await expect(page.getByTestId("cell-0-0")).toContainText("Name");
  await page.getByRole("button", { name: "More formats" }).click();
  await page.getByRole("menuitem", { name: "JSX" }).click();
  await expect(page.getByTestId("code-output")).toContainText("className");
});

test("markdown converter imports a pipe table", async ({ page }) => {
  await page.goto("/convert/markdown-to-html-table");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByTestId("import-data").click();
  await page.getByTestId("paste-data").fill("| Product | Price |\n| --- | --- |\n| Apple | 2.99 |");
  await page.getByTestId("confirm-import").click();
  await expect(page.getByTestId("cell-0-0")).toContainText("Product");
  await expect(page.getByTestId("cell-1-0")).toContainText("Apple");
});

test("search finds reference pages", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("search-button").click();
  await page.getByTestId("search-input").fill("rowspan");
  await page.getByTestId("search-result").filter({ hasText: "HTML rowspan attribute" }).click();
  await expect(page).toHaveURL(/\/attributes\/rowspan/);
  await expect(page.getByRole("heading", { name: /rowspan/i })).toBeVisible();
});

test("preserved reference and faq routes render", async ({ page }) => {
  await page.goto("/tags/table");
  await expect(page.getByRole("heading", { name: /table tag/i })).toBeVisible();
  await page.goto("/faq/what-are-html-tables-used-for");
  await expect(page.getByRole("heading", { name: /What are HTML tables used for/i })).toBeVisible();
  await page.goto("/properties/background-color");
  await expect(page.getByRole("heading", { name: /background-color/i })).toBeVisible();
});

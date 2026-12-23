import { expect, test } from "@playwright/test";

test.describe("HTML tag reference", () => {
  test("tags landing page uses categorized cards and anatomy", async ({ page }) => {
    await page.goto("/tags");
    await expect(page.getByRole("heading", { name: "HTML Table Tags", exact: true })).toBeVisible();
    await expect(page.getByTestId("table-anatomy")).toBeVisible();
    await page.getByTestId("anatomy-select-th").click();
    await expect(page.getByTestId("anatomy-details")).toContainText("<th>");
    await expect(page.getByTestId("anatomy-details").getByRole("link", { name: /View <th> documentation/ })).toBeVisible();
    await expect(page.getByTestId("tag-card-table")).toBeVisible();
    await expect(page.getByTestId("tag-card-colgroup")).toBeVisible();
    await expect(page.getByTestId("anatomy-total")).toHaveText("88");
    const totalBox = page.getByTestId("anatomy-total");
    const stockHeader = page.getByRole("columnheader", { name: "Stock" });
    const totalX = await totalBox.evaluate((el) => el.getBoundingClientRect().x);
    const stockX = await stockHeader.evaluate((el) => el.getBoundingClientRect().x);
    expect(Math.abs(totalX - stockX)).toBeLessThan(24);
    await page.getByRole("columnheader", { name: "Product" }).click();
    await expect(page.getByTestId("anatomy-details")).toContainText("<th>");
    await page.getByRole("tab", { name: "HTML" }).click();
    await expect(page.getByText('<th scope="row" colspan="2">Total stock</th>').first()).toBeVisible();
    const anatomy = page.getByTestId("table-anatomy");
    const overflow = await anatomy.evaluate((el) => ({
      x: el.scrollWidth - el.clientWidth,
      y: el.scrollHeight - el.clientHeight,
    }));
    expect(overflow.x).toBeLessThanOrEqual(2);
    const cardOverflow = await page.getByTestId("tag-card-table").evaluate((el) => ({
      x: el.scrollWidth - el.clientWidth,
      y: el.scrollHeight - el.clientHeight,
    }));
    expect(cardOverflow.x).toBeLessThanOrEqual(1);
    expect(cardOverflow.y).toBeLessThanOrEqual(1);
  });

  test("tag detail layout, sidebar, and anchors", async ({ page }) => {
    await page.goto("/tags/table");
    await expect(page.getByRole("heading", { name: /table tag/i })).toBeVisible();
    await expect(page.getByTestId("docs-sidebar").getByRole("link", { name: "<table>" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await page.getByRole("link", { name: "<th>" }).first().click();
    await expect(page).toHaveURL(/\/tags\/th/);
    await expect(page.getByRole("heading", { name: /th tag/i })).toBeVisible();
    await page.goto("/tags/caption");
    await expect(page.getByRole("heading", { name: /caption tag/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Syntax" })).toBeVisible();
    await page.goto("/tags/colgroup");
    await expect(page.getByRole("heading", { name: /colgroup tag/i })).toBeVisible();
    await expect(page.getByRole("link", { name: "Open in Generator" })).toHaveCount(0);
  });

  test("interactive example copy and generator prompt preserve work", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("generator")).toBeVisible();
    await page.getByTestId("caption-input").fill("Keep visitor table");
    await expect(page.getByTestId("save-status")).toContainText("Saved locally", { timeout: 5000 });

    await page.goto("/tags/table");
    await page.getByRole("link", { name: "Open in Generator" }).first().click();
    await expect(page.getByText("Replace current table?")).toBeVisible();
    await page.getByRole("button", { name: "Keep current table" }).click();
    await expect(page.getByTestId("caption-input")).toHaveValue("Keep visitor table");
  });

  test("missing tag slugs 404", async ({ page }) => {
    const response = await page.goto("/tags/not-a-real-tag");
    expect(response?.status()).toBe(404);
  });

  test("mobile documentation navigation", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/tags/td");
    await page.evaluate(() => document.querySelectorAll("nextjs-portal").forEach((node) => node.remove()));
    const browse = page.locator("details").filter({ hasText: "Browse HTML Tags" });
    await expect(browse).toBeVisible();
    await browse.locator("summary").click();
    const footerLink = browse.locator('a[href="/tags/tfoot"]');
    await footerLink.scrollIntoViewIfNeeded();
    await footerLink.click();
    await expect(page).toHaveURL(/\/tags\/tfoot/);
  });
});

import { expect, test } from "@playwright/test";

test.describe("generator", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("generator")).toBeVisible();
  });

  test("editing a cell updates exported HTML", async ({ page }) => {
    await page.getByTestId("cell-1-0").dblclick();
    await page.keyboard.type("Apple");
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("code-output")).toContainText("Apple");
  });

  test("changing caption updates preview and code", async ({ page }) => {
    await page.getByTestId("caption-input").fill("Products");
    await expect(page.getByTestId("table-canvas")).toContainText("Products");
    await expect(page.getByTestId("code-output")).toContainText("Products");
  });

  test("spreadsheet paste into a pristine sample replaces leftover demonstration data", async ({ page }) => {
    await expect(page.getByTestId("cell-1-0")).toContainText("Keyboard");
    await page.getByTestId("cell-0-0").click();
    await page.getByTestId("table-canvas").evaluate((node) => {
      const event = new ClipboardEvent("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "clipboardData", {
        value: {
          getData: () => "SKU\tName\tPrice\n001\tA & B\t$2\n002\tC < D\t$3",
        },
      });
      node.dispatchEvent(event);
    });
    await expect(page.getByTestId("cell-0-0")).toContainText("SKU");
    await expect(page.getByTestId("cell-1-1")).toContainText("A & B");
    await expect(page.getByTestId("cell-1-0")).not.toContainText("Keyboard");
    await expect(page.getByTestId("code-output")).not.toContainText("Stock");
    await expect(page.getByTestId("caption-input")).toHaveValue("");
    await page.getByTestId("undo").click();
    await expect(page.getByTestId("cell-1-0")).toContainText("Keyboard");
    await page.getByTestId("redo").click();
    await expect(page.getByTestId("cell-0-0")).toContainText("SKU");
  });

  test("spreadsheet paste populates multiple cells", async ({ page }) => {
    await page.getByTestId("cell-0-0").click();
    await page.getByTestId("table-canvas").evaluate((node) => {
      const event = new ClipboardEvent("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "clipboardData", {
        value: {
          getData: () => "Product\tPrice\tStock\nApple\t2.99\t12\nOrange\t3.49\t20",
        },
      });
      node.dispatchEvent(event);
    });
    await expect(page.getByTestId("cell-0-0")).toContainText("Product");
    await expect(page.getByTestId("cell-1-0")).toContainText("Apple");
    await expect(page.getByTestId("cell-2-2")).toContainText("20");
  });

  test("CSV import works", async ({ page }) => {
    await page.getByTestId("import-data").click();
    await page.getByTestId("paste-data").fill("Name,Role\nAda,Engineer\nAlan,Scientist");
    await page.getByTestId("confirm-import").click();
    await expect(page.getByTestId("cell-0-0")).toContainText("Name");
    await expect(page.getByTestId("cell-1-0")).toContainText("Ada");
  });

  test("refresh restores the saved table", async ({ page }) => {
    await page.getByTestId("caption-input").fill("Saved caption");
    await expect(page.getByTestId("save-status")).toContainText("Saved locally", { timeout: 5000 });
    await page.reload();
    await expect(page.getByTestId("caption-input")).toHaveValue("Saved caption");
  });

  test("copy and download actions work", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.getByTestId("caption-input").fill("Export me");
    await page.getByTestId("copy-code").click();
    await expect(page.getByTestId("copy-code")).toContainText("Copied");
    const downloadPromise = page.waitForEvent("download");
    await page.getByTestId("download-html").click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("table.html");
  });

  test("changing styles updates the preview and CSS", async ({ page }) => {
    await page.getByRole("button", { name: "Dark header" }).click();
    await expect(page.getByTestId("code-output")).toContainText("#18181b");
  });

  test("reset controls restore defaults", async ({ page }) => {
    await page.getByTestId("caption-input").fill("Changed");
    await page.getByRole("button", { name: "More actions" }).click();
    await page.getByTestId("reset-table").click();
    await expect(page.getByTestId("caption-input")).toHaveValue("Table 1");
  });

  test("opening an example preserves existing work until confirmed", async ({ page }) => {
    await page.getByTestId("caption-input").fill("Keep me");
    await expect(page.getByTestId("save-status")).toContainText("Saved locally", { timeout: 5000 });
    await page.goto("/?example=sticky-header");
    await expect(page.getByText("Replace current table?")).toBeVisible();
    await page.getByRole("button", { name: "Keep current table" }).click();
    await expect(page.getByTestId("caption-input")).toHaveValue("Keep me");
  });
});

test("desktop side panels collapse and restore", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByTestId("style-sidebar")).toBeVisible();
  await expect(page.getByTestId("code-panel")).toBeVisible();
  await page.getByTestId("hide-settings-panel").click();
  await expect(page.getByTestId("style-sidebar")).toBeHidden();
  await page.getByTestId("show-settings-panel").click();
  await expect(page.getByTestId("style-sidebar")).toBeVisible();
  await page.getByTestId("hide-code-panel").click();
  await expect(page.getByTestId("code-panel")).toBeHidden();
  await page.getByTestId("show-code-panel").click();
  await expect(page.getByTestId("code-panel")).toBeVisible();
});

test("mobile layout remains usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByTestId("mode-edit")).toBeVisible();
  await expect(page.getByTestId("mode-preview")).toBeVisible();
  await page.getByTestId("mode-style").click();
  await expect(page.getByTestId("style-sidebar")).toBeVisible();
  await page.getByTestId("mode-preview").click();
  await expect(page.getByTestId("table-canvas")).toBeVisible();
  await page.getByTestId("mode-code").click();
  await expect(page.getByTestId("code-panel")).toBeVisible();
  const cell = page.getByTestId("cell-0-1");
  await page.getByTestId("mode-edit").click();
  const width = await cell.evaluate((node) => node.getBoundingClientRect().width);
  expect(width).toBeGreaterThanOrEqual(110);
});

import { expect, test } from "@playwright/test";

test.describe("homepage refinements", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await expect(page.getByTestId("generator")).toBeVisible();
  });

  test("FAQ answers expand to their full height", async ({ page }) => {
    const faq = page.getByTestId("homepage-faq");
    await faq.scrollIntoViewIfNeeded();
    const triggers = faq.getByRole("button");
    const count = await triggers.count();
    expect(count).toBeGreaterThan(3);

    for (let index = 0; index < count; index += 1) {
      const trigger = triggers.nth(index);
      await trigger.click();
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
      const overflow = await trigger.evaluate((node) => {
        const item = node.closest("[data-slot='accordion-item']");
        const content = item?.querySelector("[data-slot='accordion-content']") as HTMLElement | null;
        if (!content) return Number.POSITIVE_INFINITY;
        const inner = content.firstElementChild as HTMLElement | null;
        const target = inner ?? content;
        return target.scrollHeight - Math.ceil(target.getBoundingClientRect().height);
      });
      expect(overflow).toBeLessThanOrEqual(2);
      await trigger.click();
    }
  });

  test("focus mode hides chrome and preserves table data", async ({ page }) => {
    const intro = page.getByRole("heading", { name: "HTML Table Generator", exact: true });
    await expect(intro).toBeVisible();
    await page.getByTestId("cell-1-0").dblclick();
    await page.keyboard.type("Kept");
    await page.keyboard.press("Enter");
    await page.getByTestId("focus-mode").click();
    await expect(intro).toBeHidden();
    await expect(page.getByRole("contentinfo")).toBeHidden();
    await expect(page.getByTestId("cell-1-0")).toContainText("Kept");
    await page.keyboard.press("Escape");
    await expect(intro).toBeVisible();
    await expect(page.getByTestId("cell-1-0")).toContainText("Kept");
  });

  test("modern preset styles the table without clearing data", async ({ page }) => {
    await expect(page.getByTestId("cell-1-0")).toContainText("Keyboard");
    await page.getByRole("button", { name: "Modern" }).click();
    await expect(page.getByTestId("code-output")).toContainText("#f4f4f5");
    await expect(page.getByTestId("cell-1-0")).toContainText("Keyboard");
  });
});

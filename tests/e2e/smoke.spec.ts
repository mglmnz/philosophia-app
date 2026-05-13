import { test, expect } from "@playwright/test";

test("landing → inquiry page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Philosophia" })).toBeVisible();
  await page.getByRole("link", { name: /begin inquiry/i }).click();
  await expect(page).toHaveURL(/\/inquiry/);
  await expect(page.getByText("Knowledge Base")).toBeVisible();
});

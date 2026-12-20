import { test, expect } from "@playwright/test";

test.describe("navigation", () => {
  test("user can open venue details from the home page", async ({ page }) => {
    //
    await page.goto("/");

    await expect(page.locator("#venue-container a:first-child")).toBeVisible();

    await page.locator("#venue-container a:first-child").click();

    await expect(page.locator("h1")).toContainText("Venue details");
  });
});

import { expect, test } from "@playwright/test";

test.describe("Navigation", () => {
  test("User can navigate from home page to a venue", async ({ page }) => {
    await page.goto("/");

    const firstVenue = page.locator("#venue-container a").first();
    await expect(firstVenue).toBeVisible();
    await firstVenue.click();

    await expect(
      page.getByRole("heading", { name: "Venue details" }),
    ).toBeVisible();
  });
});

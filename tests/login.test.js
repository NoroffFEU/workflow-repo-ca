import { test, expect } from "@playwright/test";

test.describe("Logging in", () => {
  test("Logging in user with env-variables", async ({ page }) => {
    await page.goto("/login");
    await page.locator(`input[name="email"]`).fill(process.env.TEST_USER_EMAIL);
    await page
      .locator(`input[name="password"]`)
      .fill(process.env.TEST_USER_PASSWORD);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByRole("button", { name: "Logout" })).toBeVisible();
  });

  test("No noroff login credentials", async ({ page }) => {
    const wrongEmail = "notValidEmail";
    const wrongPassword = "password";
    await page.goto("/login");
    await page.locator(`input[name="email"]`).fill(wrongEmail);
    await page.locator(`input[name="password"]`).fill(wrongPassword);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator("#message-container")).toContainText(
      "Please enter a noroff.no or stud.noroff.no email address.",
    );
  });

  test("Wrong login credentials", async ({ page }) => {
    const wrongEmail = "notValidEmail@stud.noroff.no";
    const wrongPassword = "password";
    await page.goto("/login");
    await page.locator(`input[name="email"]`).fill(wrongEmail);
    await page.locator(`input[name="password"]`).fill(wrongPassword);
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator("#message-container")).toContainText(
      "Invalid email or password",
    );
  });
});

test.describe("Navigation", () => {
  test("Find and view venue", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId(1).click();
    await expect(page.getByRole("main")).toContainText("Venue details");
  });
});

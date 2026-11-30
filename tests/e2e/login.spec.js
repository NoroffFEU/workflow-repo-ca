import { test, expect } from "@playwright/test";
import process from "node:process";

test.describe("Login", () => {
  test("User can log in with valid credentials", async ({ page }) => {
    await page.goto("/login");

    await page.getByPlaceholder("email").fill(process.env.TEST_USER_EMAIL);
    await page
      .getByPlaceholder("password")
      .fill(process.env.TEST_USER_PASSWORD);
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL("/");
  });

  test("User receives an error message on login with invalid credentials", async ({
    page,
  }) => {
    await page.goto("/login");

    await page.getByPlaceholder("email").fill("doesnotexist@stud.noroff.no");
    await page.getByPlaceholder("password").fill("invalid-password");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.locator("#message-container")).toHaveText(
      "Invalid email or password",
    );
  });
});

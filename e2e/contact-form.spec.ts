import { expect, test } from "@playwright/test";

test.describe("quote form", () => {
  test("shows validation errors", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send quote request" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "Please check the highlighted fields" })).toBeVisible();
    await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Please enter a phone number")).toBeVisible();
  });

  test("keeps entered values after a failed submit", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Sok Dara");
    await page.getByRole("button", { name: "Send quote request" }).click();
    await expect(page.getByLabel("Name")).toHaveValue("Sok Dara");
  });

  test("pre-selects the product from a product page", async ({ page }) => {
    await page.goto("/products/smart-film");
    await page.getByRole("link", { name: "Get a quote for this film" }).click();
    await expect(page.getByLabel("Interested in")).toHaveValue("Smart Film");
  });

  test("submits successfully", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Name").fill("Sok Dara");
    await page.getByLabel("Phone").fill("+855 12 345 678");
    await page.getByLabel(/Email/).fill("dara@example.com");
    await page.getByLabel("Interested in").selectOption("Automotive Heat Protection Film");
    await page.getByLabel("Message").fill("Toyota Camry 2022, all windows please.");
    await page.getByRole("button", { name: "Send quote request" }).click();
    await expect(page.getByRole("status")).toContainText("we've received your message");
  });
});

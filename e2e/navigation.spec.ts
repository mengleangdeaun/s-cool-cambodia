import { expect, test } from "@playwright/test";

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("products menu opens, navigates and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const trigger = nav.getByRole("button", { name: "Products" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await nav.getByRole("link", { name: "Paint Protection Film (PPF)" }).click();
    await expect(page).toHaveURL(/\/products\/paint-protection-film$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Paint Protection Film (PPF)");
  });

  test("primary links mark the current page", async ({ page }) => {
    await page.goto("/technology");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Technology" })).toHaveAttribute("aria-current", "page");
  });

  test("skip link moves focus to main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });
});

test.describe("mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("drawer opens and navigates", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const drawer = page.getByRole("navigation", { name: "Mobile" });
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Smart Film" }).click();
    await expect(page).toHaveURL(/\/products\/smart-film$/);
    await expect(drawer).toBeHidden();
  });
});

test("Get a quote is always one tap away", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: "Get a quote" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
});

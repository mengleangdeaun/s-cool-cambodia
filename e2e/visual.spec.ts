import { expect, test } from "@playwright/test";

// Run with VISUAL=1. Update baselines with: VISUAL=1 npx playwright test visual --update-snapshots
for (const route of ["/", "/products/automotive-heat-protection-film", "/contact"]) {
  test(`visual ${route} @visual`, async ({ page }) => {
    await page.goto(route);
    await expect(page).toHaveScreenshot({ fullPage: true, animations: "disabled" });
  });
}

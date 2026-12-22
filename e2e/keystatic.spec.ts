import { expect, test } from "@playwright/test";

// In local mode the editor loads without GitHub sign-in.
test("content editor lists the collections", async ({ page, isMobile }) => {
  test.skip(isMobile, "editor is desktop-only");
  test.skip(!!process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO, "GitHub mode needs a real sign-in");
  await page.goto("/keystatic");
  await expect(page.getByText("Products").first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("Site settings & contact").first()).toBeVisible();
});

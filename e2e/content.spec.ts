import { expect, test } from "@playwright/test";
import { contentSlugs, productTitle } from "./helpers";

// Guards the content team: every entry saved in Keystatic must render.
test.describe("products from Keystatic", () => {
  const slugs = contentSlugs("products");

  test("catalogue lists every product", async ({ page }) => {
    await page.goto("/products");
    await expect(page.getByTestId("product-card")).toHaveCount(slugs.length);
  });

  for (const slug of slugs) {
    test(`/products/${slug}`, async ({ page }) => {
      const res = await page.goto(`/products/${slug}`);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(productTitle(slug));
      const quote = page.getByRole("link", { name: "Get a quote for this film" });
      await expect(quote).toHaveAttribute("href", `/contact?product=${slug}`);
    });
  }
});

test("project and news entries render", async ({ page }) => {
  for (const [col, base] of [["projects", "/projects"], ["news", "/news"]] as const) {
    for (const slug of contentSlugs(col)) {
      expect((await page.goto(`${base}/${slug}`))?.status(), `${base}/${slug}`).toBe(200);
    }
  }
});

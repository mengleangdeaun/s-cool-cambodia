import { expect, test } from "@playwright/test";

const cases = [
  { path: "/", jsonLd: "LocalBusiness" },
  { path: "/products/paint-protection-film", jsonLd: "Product" },
  { path: "/about", jsonLd: "LocalBusiness" },
];

test.describe("SEO essentials", () => {
  for (const c of cases) {
    test(c.path, async ({ page }) => {
      await page.goto(c.path);
      await expect(page).toHaveTitle(/S-COOL/);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(30);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${c.path === "/" ? "" : c.path}$`));
      const types = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(types.map((t) => JSON.parse(t)["@type"])).toContain(c.jsonLd);
    });
  }

  test("robots.txt blocks the editor", async ({ request }) => {
    const body = await (await request.get("/robots.txt")).text();
    expect(body).toContain("Disallow: /keystatic");
  });
});

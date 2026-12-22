import { expect, test } from "@playwright/test";
import { staticRoutes, trackErrors } from "./helpers";

test.describe("every page loads cleanly", () => {
  for (const route of staticRoutes) {
    test(`${route}`, async ({ page }) => {
      const tracker = trackErrors(page);
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      tracker.assertNone();
    });
  }

  test("sitemap lists every page and each returns 200", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    expect(urls.length).toBeGreaterThanOrEqual(staticRoutes.length);
    for (const p of urls) expect((await request.get(p)).status(), p).toBe(200);
  });

  test("unknown pages return a friendly 404", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
});

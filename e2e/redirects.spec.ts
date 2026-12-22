import { expect, test } from "@playwright/test";
import { legacyRedirects } from "../next.config";

test.describe("legacy Wix URLs redirect permanently", () => {
  for (const [from, to] of Object.entries(legacyRedirects)) {
    test(`${from} → ${to}`, async ({ request }) => {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(res.status()).toBe(308);
      expect(res.headers()["location"]).toBe(to);
      expect((await request.get(to)).status()).toBe(200);
    });
  }
});

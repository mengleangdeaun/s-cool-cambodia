import fs from "node:fs";
import path from "node:path";
import { expect, type Page } from "@playwright/test";

/** Slugs of a Keystatic collection, read straight from the repo. */
export function contentSlugs(collection: "products" | "projects" | "news" | "careers") {
  const dir = path.join(process.cwd(), "content", collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdoc"))
    .map((f) => f.replace(/\.mdoc$/, ""));
}

export function productTitle(slug: string) {
  const file = fs.readFileSync(path.join(process.cwd(), "content/products", `${slug}.mdoc`), "utf8");
  return file.match(/^title:\s*(.+)$/m)![1].trim().replace(/^['"]|['"]$/g, "");
}

export const staticRoutes = [
  "/", "/products", "/automotive", "/architectural", "/technology", "/projects",
  "/news", "/warranty", "/about", "/careers", "/contact",
];

/** Collects console errors and failed same-origin requests on a page. */
export function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return {
    errors,
    assertNone: () => expect(errors, errors.join("\n")).toEqual([]),
  };
}

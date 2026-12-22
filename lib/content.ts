import "server-only";
import Markdoc, { type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife, cacheTag } from "next/cache";
import keystaticConfig from "@/keystatic.config";

/**
 * All content reads go through here. Each function is a `use cache` scope so
 * pages prerender at build time (content changes arrive as Git commits, which
 * trigger a rebuild). Return values must be serializable, so rich text is
 * returned as a plain Markdoc render tree, not a Markdoc AST instance.
 */
const reader = createReader(process.cwd(), keystaticConfig);

export type RichText = RenderableTreeNode;

function toTree(node: Node): RichText {
  const tree = Markdoc.transform(node);
  return JSON.parse(JSON.stringify(tree)) as RichText;
}

async function body(field: () => Promise<{ node: Node }>): Promise<RichText> {
  const { node } = await field();
  return toTree(node);
}

function cache(tag: string) {
  cacheLife("max");
  cacheTag("content", tag);
}

/* ---------- Singletons ---------- */

function extractMapEmbedUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const srcMatch = trimmed.match(/src\s*=\s*["']([^"']+)["']/i);
  const candidate = (srcMatch ? srcMatch[1] : trimmed).trim();
  return candidate.startsWith("https://www.google.com/maps/embed") ? candidate : null;
}

export async function getSettings() {
  "use cache";
  cache("settings");
  const s = await reader.singletons.settings.read();
  return {
    companyName: s?.companyName || "S-COOL Cambodia",
    tagline: s?.tagline ?? "",
    description: s?.description ?? "",
    phones: (s?.phones ?? []).filter(Boolean),
    email: s?.email ?? "",
    hours: s?.hours ?? "",
    locations: (s?.locations ?? []).map((loc) => ({
      name: loc.name,
      address: loc.address ?? "",
      phone: loc.phone ?? "",
      hours: loc.hours ?? "",
      mapUrl: loc.mapUrl ?? null,
      mapEmbedUrl: extractMapEmbedUrl(loc.mapEmbedUrl),
    })),
    social: s?.social ?? [],
  };
}
export type Settings = Awaited<ReturnType<typeof getSettings>>;
export type BranchLocation = Settings["locations"][number];

export async function getHomepage() {
  "use cache";
  cache("homepage");
  return reader.singletons.homepage.readOrThrow();
}

export async function getAbout() {
  "use cache";
  cache("about");
  const a = await reader.singletons.about.readOrThrow();
  return { ...a, story: await body(a.story) };
}

export async function getTechnology() {
  "use cache";
  cache("technology");
  const t = await reader.singletons.technology.readOrThrow();
  return { ...t, body: await body(t.body) };
}

export async function getWarranty() {
  "use cache";
  cache("warranty");
  const w = await reader.singletons.warranty.readOrThrow();
  return { ...w, body: await body(w.body) };
}

/* ---------- Products ---------- */

export type Category = "automotive" | "architectural";
/** `audience` is the plain-language label a visitor recognises; `title` stays the trade term. */
export const categories: Record<Category, { title: string; audience: string; href: string; intro: string }> = {
  automotive: {
    title: "Automotive",
    audience: "For cars",
    href: "/automotive",
    intro: "Window, windshield and paint protection films for a cooler, safer drive.",
  },
  architectural: {
    title: "Architectural",
    audience: "For homes and buildings",
    href: "/architectural",
    intro: "Solar control, safety, decorative and smart films for homes and buildings.",
  },
};

export async function getProducts() {
  "use cache";
  cache("products");
  const all = await reader.collections.products.all();
  return all
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      category: entry.category as Category,
      order: entry.order ?? 0,
      summary: entry.summary,
      image: entry.image,
    }))
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}
export type ProductSummary = Awaited<ReturnType<typeof getProducts>>[number];

export async function getProduct(slug: string) {
  "use cache";
  cache(`product:${slug}`);
  const p = await reader.collections.products.read(slug);
  if (!p) return null;
  return { ...p, slug, category: p.category as Category, body: await body(p.body) };
}

/* ---------- Projects, news, careers ---------- */

export async function getProjects() {
  "use cache";
  cache("projects");
  const all = await reader.collections.projects.all();
  return all
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      sector: entry.sector,
      location: entry.location,
      date: entry.date,
      cover: entry.cover,
      summary: entry.summary,
    }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export async function getProject(slug: string) {
  "use cache";
  cache(`project:${slug}`);
  const p = await reader.collections.projects.read(slug);
  if (!p) return null;
  return { ...p, slug, body: await body(p.body) };
}

export async function getNews() {
  "use cache";
  cache("news");
  const all = await reader.collections.news.all();
  return all
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      date: entry.date,
      cover: entry.cover,
      summary: entry.summary,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNewsPost(slug: string) {
  "use cache";
  cache(`news:${slug}`);
  const p = await reader.collections.news.read(slug);
  if (!p) return null;
  return { ...p, slug, body: await body(p.body) };
}

export async function getCareers() {
  "use cache";
  cache("careers");
  const all = await reader.collections.careers.all({ resolveLinkedFiles: true });
  return all
    .filter(({ entry }) => entry.open)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      location: entry.location,
      type: entry.type,
      summary: entry.summary,
      body: toTree(entry.body.node),
    }))
    .sort((a, b) => a.title.localeCompare(b.title));
}

/**
 * With Cache Components, generateStaticParams must return at least one entry.
 * An empty collection yields a placeholder that the page turns into a 404.
 */
export const PLACEHOLDER_SLUG = "__none__";
export function staticParams(slugs: string[]) {
  return (slugs.length ? slugs : [PLACEHOLDER_SLUG]).map((slug) => ({ slug }));
}

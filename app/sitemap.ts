import type { MetadataRoute } from "next";
import { getNews, getProducts, getProjects } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, projects, news] = await Promise.all([getProducts(), getProjects(), getNews()]);
  const paths = [
    "/", "/products", "/automotive", "/architectural", "/technology", "/projects",
    "/news", "/warranty", "/about", "/careers", "/contact",
    ...products.map((p) => `/products/${p.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...news.map((p) => `/news/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${siteUrl}${p === "/" ? "" : p}` }));
}

import type { Metadata } from "next";
import { ArticlePage } from "@/components/article-page";
import { getTechnology } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTechnology();
  return { title: t.seo.title || t.title, description: t.seo.description || t.intro || undefined, alternates: { canonical: "/technology" } };
}

export default async function TechnologyPage() {
  const t = await getTechnology();
  return <ArticlePage title={t.title} intro={t.intro} image={t.image} body={t.body} />;
}

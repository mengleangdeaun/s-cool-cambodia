import type { Metadata } from "next";
import { ArticlePage } from "@/components/article-page";
import { getWarranty } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const w = await getWarranty();
  return { title: w.seo.title || w.title, description: w.seo.description || w.intro || undefined, alternates: { canonical: "/warranty" } };
}

export default async function WarrantyPage() {
  const w = await getWarranty();
  return <ArticlePage title={w.title} intro={w.intro} body={w.body} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/article-page";
import { formatDate } from "@/components/sections";
import { getNews, getNewsPost, staticParams } from "@/lib/content";

export async function generateStaticParams() {
  return staticParams((await getNews()).map((p) => p.slug));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const p = await getNewsPost((await params).slug);
  if (!p) return {};
  return { title: p.seo.title || p.title, description: p.seo.description || p.summary || undefined, alternates: { canonical: `/news/${p.slug}` } };
}

export default async function NewsPostPage({ params }: PageProps<"/news/[slug]">) {
  const p = await getNewsPost((await params).slug);
  if (!p) notFound();
  return <ArticlePage meta={formatDate(p.date)} title={p.title} intro={p.summary} image={p.cover} body={p.body} />;
}

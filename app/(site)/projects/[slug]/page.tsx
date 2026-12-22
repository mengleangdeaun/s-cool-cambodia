import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/article-page";
import { getProject, getProjects, staticParams } from "@/lib/content";

export async function generateStaticParams() {
  return staticParams((await getProjects()).map((p) => p.slug));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return { title: p.seo.title || p.title, description: p.seo.description || p.summary || undefined, alternates: { canonical: `/projects/${p.slug}` } };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = await getProject((await params).slug);
  if (!p) notFound();
  return (
    <ArticlePage meta={p.location || undefined} title={p.title} intro={p.summary} image={p.cover} body={p.body}>
      {p.gallery.length > 0 && (
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.gallery.filter(Boolean).map((src) => (
            <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src={src!} alt="" fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      )}
    </ArticlePage>
  );
}

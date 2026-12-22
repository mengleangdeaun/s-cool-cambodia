import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/container";
import { EmptyState, PageHeader, formatDate } from "@/components/sections";
import { StoryCard } from "@/components/story-card";
import { getNews } from "@/lib/content";

export const metadata: Metadata = {
  title: "News & events",
  description: "News, events and announcements from S-COOL Cambodia.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const posts = await getNews();
  return (
    <>
      <PageHeader title="What's new at S-COOL" />
      <Section>
        <Container>
          {posts.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <li key={p.slug}>
                  <StoryCard href={`/news/${p.slug}`} title={p.title} meta={formatDate(p.date)} summary={p.summary} cover={p.cover} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState>No news yet. Check back soon.</EmptyState>
          )}
        </Container>
      </Section>
    </>
  );
}

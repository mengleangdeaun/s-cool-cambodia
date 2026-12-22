import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { CtaBand, EmptyState, PageHeader } from "@/components/sections";
import { StoryCard } from "@/components/story-card";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Window film installations by S-COOL Cambodia for cars, homes, offices and institutions.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHeader title="Our work" intro="A selection of cars, homes and buildings we've protected with S-COOL film." />
      <Section>
        <Container>
          {projects.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <StoryCard href={`/projects/${p.slug}`} title={p.title} meta={p.location} summary={p.summary} cover={p.cover} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState>
              Project stories are coming soon. Until then,{" "}
              <Link href={`/contact?subject=${encodeURIComponent("References for a similar project")}`} className="font-medium text-ink underline decoration-brand decoration-2 underline-offset-4">
                ask us for references
              </Link>{" "}
              from installations like yours.
            </EmptyState>
          )}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}

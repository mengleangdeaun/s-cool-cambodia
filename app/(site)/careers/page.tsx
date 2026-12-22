import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState, PageHeader } from "@/components/sections";
import { getCareers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the S-COOL Cambodia team.",
  alternates: { canonical: "/careers" },
};

export default async function CareersPage() {
  const jobs = await getCareers();
  return (
    <>
      <PageHeader title="Work with us" intro="We're always looking for careful installers and friendly, knowledgeable sales people." />
      <Section>
        <Container className="max-w-3xl">
          {jobs.length ? (
            <ul className="divide-y divide-line border-y border-line">
              {jobs.map((j) => (
                <li key={j.slug}>
                  <details className="group py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <span>
                        <span className="block text-lg font-semibold">{j.title}</span>
                        <span className="mt-1 block text-sm text-muted">{[j.type, j.location].filter(Boolean).join(" · ")}</span>
                      </span>
                      <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="mt-6">
                      {j.summary && <p className="mb-4 text-ink-2">{j.summary}</p>}
                      <RichText content={j.body} />
                      <ButtonLink href={`/contact?subject=${encodeURIComponent(`Job application: ${j.title}`)}`} className="mt-6">
                        Apply
                      </ButtonLink>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState>There are no open positions right now. You&apos;re welcome to send us your CV through the contact page.</EmptyState>
          )}
        </Container>
      </Section>
    </>
  );
}

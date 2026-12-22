import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export type Statement = {
  readonly title: string;
  readonly text: string;
};

/** About page: the first two statements (vision, mission) lead as large quotes; the rest follow as rows on the same two-column grid. */
export function WhatDrivesUs({ statements }: { statements: readonly Statement[] }) {
  if (statements.length === 0) return null;

  const lead = statements.slice(0, 2);
  const details = statements.slice(2);

  return (
    <Section tone="surface">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading title="Vision, mission and values" />
          <p className="max-w-sm text-base leading-relaxed text-ink-2">
            The principles behind every film we develop, specify, and install across Cambodia.
          </p>
        </div>

        <div className={`mt-12 grid gap-x-12 gap-y-10 ${lead.length > 1 ? "md:grid-cols-2" : ""}`}>
          {lead.map((s) => (
            <article key={s.title} className="border-t border-ink/15 pt-6">
              <h3 className="text-title text-ink">{s.title}</h3>
              <span aria-hidden className="mt-4 block h-[3px] w-10 bg-brand" />
              <p className="mt-6 max-w-[22ch] text-h2 font-medium text-ink">{s.text}</p>
            </article>
          ))}
        </div>

        {details.length > 0 && (
          <dl className="mt-16 border-t border-ink/15">
            {details.map((s) => (
              <div key={s.title} className="grid gap-3 border-b border-line py-8 last:border-b-0 md:grid-cols-2 md:gap-12">
                <dt className="text-title text-ink">{s.title}</dt>
                <dd className="max-w-[60ch] text-base leading-relaxed text-ink-2 md:text-lg">{s.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </Section>
  );
}

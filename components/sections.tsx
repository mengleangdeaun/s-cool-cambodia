import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";

/** `meta` is factual context shown under the title (a date, a location), never a label above it. */
export function PageHeader({ meta, title, intro, children }: { meta?: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-line bg-paper">
      <Container className="py-14 md:py-20">
        <h1 className="max-w-3xl text-h1 text-ink">{title}</h1>
        {meta && <p className="mt-3 text-sm text-muted">{meta}</p>}
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{intro}</p>}
        {children}
      </Container>
    </div>
  );
}

export function CtaBand({
  title = "Not sure which film is right for you?",
  text = "Tell us about your car or building. We'll recommend the right film and give you a clear quote.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <Section tone="brand">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-h2">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-2">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <ButtonLink href="/contact" variant="dark">Get a quote</ButtonLink>
          <ButtonLink href="/products" variant="ghost-dark">
            View products
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className="rounded-lg border border-dashed border-line bg-white p-8 text-center text-ink-2">{children}</p>;
}

export function formatDate(iso: string | null | undefined) {
  if (!iso) return "";
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHeader } from "@/components/sections";
import { getProducts, getSettings } from "@/lib/content";
import { ContactForm } from "./contact-form";

function isSafeMapEmbedUrl(url: string | null): url is string {
  return Boolean(url && url.startsWith("https://www.google.com/maps/embed"));
}

export const metadata: Metadata = {
  title: "Contact & quote",
  description: "Request a quote for window film, paint protection film or safety film in Cambodia.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  const options = products.map(({ slug, title }) => ({ slug, title }));
  const embeddedLocations = settings.locations.filter((loc) => isSafeMapEmbedUrl(loc.mapEmbedUrl));

  const generalRows = [
    settings.phones.length > 0 && {
      Icon: Phone,
      label: "Call",
      content: settings.phones.map((p) => (
        <p key={p}><a href={`tel:${p.replace(/[^\d+]/g, "")}`} className="hover:underline">{p}</a></p>
      )),
    },
    settings.email && { Icon: Mail, label: "Email", content: <a href={`mailto:${settings.email}`} className="hover:underline">{settings.email}</a> },
    settings.hours && { Icon: Clock, label: "Opening hours", content: <p className="whitespace-pre-line">{settings.hours}</p> },
  ].filter(Boolean) as { Icon: typeof Phone; label: string; content: React.ReactNode }[];

  return (
    <>
      <PageHeader title="Get a quote" intro="Tell us what you'd like to protect. We'll reply within one working day with a recommendation and a clear price." />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            {settings.phones.length > 0 && (
              <p className="mb-6 flex flex-wrap items-center gap-x-5 rounded-lg border border-line bg-white px-4 py-3 text-base text-ink-2 lg:hidden">
                <span className="flex basis-full items-center gap-2">
                  <Phone aria-hidden className="size-4 shrink-0 text-ink" strokeWidth={1.5} />
                  Prefer to call?
                </span>
                {settings.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-brand decoration-2 underline-offset-4">
                    {p}
                  </a>
                ))}
              </p>
            )}
            <Suspense fallback={<div className="h-[520px] rounded-lg border border-line bg-white" />}>
              <ContactForm products={options} phones={settings.phones} />
            </Suspense>
          </div>
          <aside className="space-y-8">
            {settings.locations.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <MapPin aria-hidden className="size-5 shrink-0 text-ink" strokeWidth={1.5} />
                  <h2 className="text-label uppercase text-muted">
                    {settings.locations.length > 1 ? "Our branches" : "Visit"}
                  </h2>
                </div>
                <div className="divide-y divide-line">
                  {settings.locations.map((loc) => (
                    <div key={`${loc.name}-${loc.address}`} className="py-5 first:pt-0 last:pb-0">
                      <h3 className="text-base font-semibold text-ink">{loc.name}</h3>
                      {loc.address && <p className="mt-1.5 whitespace-pre-line text-base leading-relaxed text-ink-2">{loc.address}</p>}
                      {loc.phone && (
                        <p className="mt-2 text-ui text-ink">
                          <a href={`tel:${loc.phone.replace(/[^\d+]/g, "")}`} className="hover:underline">{loc.phone}</a>
                        </p>
                      )}
                      {loc.hours && <p className="mt-1.5 whitespace-pre-line text-sm text-muted">{loc.hours}</p>}
                      {loc.mapUrl && (
                        <a
                          href={loc.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-block text-ui font-medium text-ink underline decoration-brand decoration-2 underline-offset-4"
                        >
                          Open in Google Maps
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {generalRows.map(({ Icon, label, content }) => (
              <div key={label} className="flex gap-4">
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-ink" strokeWidth={1.5} />
                <div>
                  <h2 className="text-label uppercase text-muted">{label}</h2>
                  <div className="mt-1.5 text-base text-ink">{content}</div>
                </div>
              </div>
            ))}
          </aside>
        </Container>
      </Section>

      {embeddedLocations.length > 0 && (
        <Section tone="surface">
          <Container>
            <SectionHeading
              title={embeddedLocations.length > 1 ? "Our locations" : "Our location"}
            />
            <div className={`mt-10 grid gap-8 ${embeddedLocations.length > 1 ? "md:grid-cols-2" : ""}`}>
              {embeddedLocations.map((loc) => (
                <article key={`map-${loc.name}`} className="flex flex-col">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
                    <iframe
                      src={loc.mapEmbedUrl!}
                      title={`Google Map for ${loc.name}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                      allowFullScreen
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-title text-ink">{loc.name}</h3>
                    {loc.mapUrl && (
                      <a
                        href={loc.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-ui font-medium text-ink underline decoration-brand decoration-2 underline-offset-4"
                      >
                        Directions
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}

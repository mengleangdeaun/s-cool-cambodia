import type { Metadata } from "next";
import { Mail, Phone, Clock } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHeader } from "@/components/sections";
import { getSettings } from "@/lib/content";

function isSafeMapEmbedUrl(url: string | null): url is string {
  return Boolean(url && url.startsWith("https://www.google.com/maps/embed"));
}

const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
const link = "underline decoration-brand decoration-2 underline-offset-4 hover:decoration-ink";

export const metadata: Metadata = {
  title: "Contact & quote",
  description: "Call, email or visit S-COOL Cambodia for a quote on window film, paint protection film or safety film.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSettings();
  const { locations } = settings;

  const channels = [
    settings.phones.length > 0 && {
      Icon: Phone,
      label: "Call",
      content: (
        <ul>
          {settings.phones.map((p) => (
            <li key={p}>
              <a href={tel(p)} className={`inline-flex min-h-11 items-center text-h3 font-semibold text-ink tabular-nums ${link}`}>{p}</a>
            </li>
          ))}
        </ul>
      ),
    },
    settings.email && {
      Icon: Mail,
      label: "Email",
      content: (
        <a href={`mailto:${settings.email}`} className={`inline-flex min-h-11 items-center text-lg font-medium text-ink [overflow-wrap:anywhere] ${link}`}>
          {settings.email}
        </a>
      ),
    },
    settings.hours && { Icon: Clock, label: "Opening hours", content: <p className="whitespace-pre-line pt-2 text-lg text-ink-2">{settings.hours}</p> },
  ].filter(Boolean) as { Icon: typeof Phone; label: string; content: React.ReactNode }[];

  return (
    <>
      <PageHeader
        title="Get a quote"
        intro="Call or email us and tell us what you'd like to protect. We'll recommend the right film and give you a clear price."
      />
      <Section>
        <Container>
          {channels.length > 0 && (
            <ul className="grid gap-x-12 gap-y-10 md:auto-cols-fr md:grid-flow-col">
              {channels.map(({ Icon, label, content }) => (
                <li key={label} className="border-t border-ink/15 pt-6">
                  <h2 className="flex items-center gap-2 text-title text-ink">
                    <Icon aria-hidden className="size-5 shrink-0" strokeWidth={1.5} />
                    {label}
                  </h2>
                  <div className="mt-3">{content}</div>
                </li>
              ))}
            </ul>
          )}

          {locations.length > 0 && (
            <div className="mt-20">
              <SectionHeading title={locations.length > 1 ? "Our branches" : "Visit us"} />
              <div className={`mt-10 grid gap-12 ${locations.length > 1 ? "md:grid-cols-2" : "max-w-2xl"}`}>
                {locations.map((loc) => (
                  <article key={`${loc.name}-${loc.address}`}>
                    {isSafeMapEmbedUrl(loc.mapEmbedUrl) && (
                      <div className="mb-6 aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface">
                        <iframe
                          src={loc.mapEmbedUrl}
                          title={`Google Map for ${loc.name}`}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          className="h-full w-full border-0"
                          allowFullScreen
                        />
                      </div>
                    )}
                    <h3 className="text-title text-ink">{loc.name}</h3>
                    {loc.address && <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-ink-2">{loc.address}</p>}
                    {loc.phone && (
                      <p className="mt-2 text-ui text-ink">
                        <a href={tel(loc.phone)} className="hover:underline">{loc.phone}</a>
                      </p>
                    )}
                    {loc.hours && <p className="mt-1.5 whitespace-pre-line text-sm text-muted">{loc.hours}</p>}
                    {loc.mapUrl && (
                      <a
                        href={loc.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-3 inline-flex min-h-11 items-center text-ui font-medium text-ink ${link}`}
                      >
                        Directions
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { companyNav } from "@/lib/site";
import type { ProductSummary, Settings } from "@/lib/content";

const socialLabels: Record<string, string> = {
  facebook: "Facebook",
  telegram: "Telegram",
  tiktok: "TikTok",
  instagram: "Instagram",
  youtube: "YouTube",
};

export function SiteFooter({ settings, products }: { settings: Settings; products: ProductSummary[] }) {
  const col = (title: string, items: { label: string; href: string }[]) => (
    <div>
      <h2 className="text-label uppercase text-white/50">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-ui text-white/80 transition-colors hover:text-white">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  const byCat = (c: string) => products.filter((p) => p.category === c).map((p) => ({ label: p.title, href: `/products/${p.slug}` }));
  const branchCols = settings.locations.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";

  return (
    // Bottom padding on phones keeps the fixed contact bar from covering the last row.
    <footer className="bg-ink pb-20 text-white sm:pb-0">
      {settings.locations.length > 0 && (
        <div className="border-t border-white/10">
          <Container className="py-10">
            <h2 className="text-label uppercase text-white/50">{settings.locations.length > 1 ? "Our branches" : "Visit us"}</h2>
            <div className={`mt-6 grid gap-8 ${branchCols}`}>
              {settings.locations.map((loc) => {
                const hours = loc.hours || settings.hours;
                return (
                  <div key={`${loc.name}-${loc.address}`} className="flex flex-col gap-2">
                    <h3 className="flex items-center gap-2 text-base font-medium text-white">
                      <MapPin aria-hidden className="size-4 shrink-0 text-brand" strokeWidth={1.75} />
                      {loc.name}
                    </h3>
                    {loc.address && (
                      <p className="whitespace-pre-line pl-6 text-sm leading-relaxed text-white/70">
                        {loc.address}
                      </p>
                    )}
                    <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1.5 pl-6 text-sm">
                      {hours && (
                        <span className="inline-flex items-center gap-1.5 text-white/60">
                          <Clock aria-hidden className="size-3.5 shrink-0" strokeWidth={1.5} />
                          {hours}
                        </span>
                      )}
                      {loc.phone && (
                        <a
                          href={`tel:${loc.phone.replace(/[^\d+]/g, "")}`}
                          className="inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white"
                        >
                          <Phone aria-hidden className="size-3.5 shrink-0" strokeWidth={1.5} />
                          {loc.phone}
                        </a>
                      )}
                      {loc.mapUrl && (
                        <a
                          href={loc.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-white underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand"
                        >
                          Directions
                          <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </div>
      )}

      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo light />
          {settings.tagline && <p className="mt-4 text-base leading-relaxed text-white/70">{settings.tagline}</p>}

          {(settings.phones.length > 0 || settings.email) && (
            <address className="mt-6 space-y-2.5 text-ui not-italic text-white/80">
              {settings.phones.length > 0 && (
                <div className="flex items-start gap-2.5">
                  <Phone aria-hidden className="mt-1 size-4 shrink-0 text-white/50" strokeWidth={1.5} />
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {settings.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-white">
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {settings.email && (
                <div className="flex items-center gap-2.5">
                  <Mail aria-hidden className="size-4 shrink-0 text-white/50" strokeWidth={1.5} />
                  <a href={`mailto:${settings.email}`} className="transition-colors hover:text-white">
                    {settings.email}
                  </a>
                </div>
              )}
            </address>
          )}

          {settings.social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {settings.social.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/75 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-brand"
                  >
                    {socialLabels[s.network] ?? s.network}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {col("Automotive", byCat("automotive"))}
        {col("Architectural", byCat("architectural"))}
        {col("Company", [...companyNav])}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
          <p>Staying Cool, Staying Safe!</p>
        </Container>
      </div>
      <MobileContactBar phone={settings.phones[0]} />
    </footer>
  );
}

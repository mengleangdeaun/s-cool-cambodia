import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/product-card";
import { CtaBand } from "@/components/sections";
import { categories, getHomepage, getProducts } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomepage();
  const meta: Metadata = { alternates: { canonical: "/" } };
  if (home.seo.title) meta.title = { absolute: home.seo.title };
  if (home.seo.description) meta.description = home.seo.description;
  return meta;
}

export default async function HomePage() {
  const [home, products] = await Promise.all([getHomepage(), getProducts()]);
  const featured = home.featuredProducts
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        {/* Photo bleeds off the right edge and dissolves into the ink: an eased mask fades it to the left (desktop) and bottom (all sizes). */}
        {home.heroImage && (
          <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[56svh] [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[55%] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.08)_12%,rgb(0_0_0/0.35)_26%,rgb(0_0_0/0.75)_40%,black_52%),linear-gradient(to_bottom,black_80%,transparent)] xl:w-[62%]">
            {/* shortcut: focal points are tuned per breakpoint to the current photo (keep the person, hide its baked-in ad text); reset to object-right when the real photo lands. */}
            <Image src={home.heroImage} alt="" fill priority sizes="(min-width: 1280px) 62vw, (min-width: 1024px) 55vw, 100vw" className="object-cover object-[50%_center] sm:object-[72%_center] lg:object-[55%_center] xl:object-[72%_center]" />
          </div>
        )}
        <Container className={home.heroImage ? "flex flex-col pt-[50svh] pb-16 lg:min-h-[600px] lg:justify-center lg:py-28" : "py-20 md:py-28"}>
          <div className="max-w-[30rem]">
            <h1 className="text-display">{home.heroTitle}</h1>
            {home.heroText && <p className="mt-6 text-lg leading-relaxed text-white/75">{home.heroText}</p>}
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Get a quote</ButtonLink>
              <ButtonLink href="/products" variant="ghost-light">
                View products
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Two solutions */}
      <Section>
        <Container>
          <SectionHeading title="What would you like to protect?" />
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
            {(Object.keys(categories) as (keyof typeof categories)[]).map((key) => {
              const c = categories[key];
              const items = products.filter((p) => p.category === key);
              return (
                <div key={key} className="md:px-10 md:first:pl-0 md:last:pr-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-h3">{c.audience}</h3>
                  </div>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-ink-2">{c.intro}</p>
                  <ul className="mt-6 border-t border-line">
                    {items.map((p) => (
                      <li key={p.slug} className="border-b border-line">
                        <Link href={`/products/${p.slug}`} className="group flex min-h-12 items-center justify-between gap-4 py-3 text-base text-ink hover:text-ink-2">
                          {p.title}
                          <ArrowRight aria-hidden className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={c.href} className="mt-6 inline-flex items-center gap-1.5 text-ui font-medium underline decoration-brand decoration-2 underline-offset-4">
                    All {c.title.toLowerCase()} films
                  </Link>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Proof: the ceramic technology and its figures (stats + pillars from Keystatic) */}
      {(home.stats.length > 0 || home.pillars.length > 0) && (
        <Section tone="surface" aria-labelledby="proof-title" className="md:py-32">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
              <div>
                <h2 id="proof-title" className="text-balance text-h2">
                  Built on Super Ceramic ATO
                </h2>
                <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-ink-2">
                  S-COOL film carries antimony tin oxide (ATO), a ceramic compound our R&amp;D team in Singapore developed for maximum heat rejection.
                </p>
                <Link href="/technology" className="mt-8 inline-flex items-center gap-1.5 font-medium underline decoration-brand decoration-2 underline-offset-4">
                  How our film is made <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
              {home.stats.length > 0 && (
                <ul className="grid grid-cols-2 gap-x-6 sm:gap-x-12">
                  {home.stats.map((s) => (
                    <li key={`${s.value}-${s.label}`} className="border-t border-ink/15 pb-8 pt-6 sm:pb-10">
                      <p className="text-figure tabular-nums text-ink [overflow-wrap:anywhere]">{s.value}</p>
                      <span aria-hidden className="mt-5 block h-[3px] w-10 bg-brand" />
                      <p className="mt-4 max-w-[30ch] text-pretty text-base leading-relaxed text-ink-2">{s.label}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {home.pillars.length > 0 && (
              <div className="mt-12 border-t border-ink/15 pt-10 lg:mt-16">
                {home.pillarsTitle && <h3 className="text-lg font-semibold text-ink">{home.pillarsTitle}</h3>}
                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-8 lg:grid-cols-4">
                  {home.pillars.map((p) => (
                    <li key={p.title}>
                      <p className="font-semibold text-ink">{p.title}</p>
                      <p className="mt-1 text-pretty text-base leading-relaxed text-ink-2">{p.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Container>
        </Section>
      )}

      {/* Featured products */}
      {featured.length > 0 && (
        <Section>
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading title="Popular films" />
              <Link href="/products" className="font-medium underline decoration-brand decoration-2 underline-offset-4">
                View products
              </Link>
            </div>
            <div className="mt-12">
              <ProductGrid products={featured} />
            </div>
          </Container>
        </Section>
      )}

      <CtaBand title={home.ctaTitle || undefined} text={home.ctaText || undefined} />
    </>
  );
}

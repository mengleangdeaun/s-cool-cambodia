import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RichText } from "@/components/ui/rich-text";
import { ProductGrid } from "@/components/product-card";
import { CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/json-ld";
import { categories, getProduct, getProducts, staticParams } from "@/lib/content";
import { quoteHref, siteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return staticParams((await getProducts()).map((p) => p.slug));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  const meta: Metadata = {
    title: product.seo.title || product.title,
    description: product.seo.description || product.summary,
    alternates: { canonical: `/products/${product.slug}` },
  };
  if (product.image) meta.openGraph = { images: [product.image] };
  return meta;
}

function treeText(node: unknown): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(treeText).join(" ");
  if (node && typeof node === "object" && "children" in node) return treeText((node as { children: unknown }).children);
  return "";
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const cat = categories[product.category];
  const related = (await getProducts()).filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);
  // Editors often paste the summary as the body; don't print the same sentence twice.
  const bodyText = treeText(product.body).replace(/\s+/g, " ").trim();
  const showBody = bodyText !== "" && bodyText !== product.summary.replace(/\s+/g, " ").trim();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          description: product.summary,
          brand: { "@type": "Brand", name: "S-COOL" },
          category: cat.title,
          url: `${siteUrl}/products/${product.slug}`,
          image: product.image ? `${siteUrl}${product.image}` : undefined,
        }}
      />
      <div className="border-b border-line">
        <Container className="py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-ink">Home</Link></li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li><Link href="/products" className="hover:text-ink">Products</Link></li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li><Link href={cat.href} className="hover:text-ink">{cat.title}</Link></li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="text-ink">{product.title}</li>
            </ol>
          </nav>
          <div className={`grid items-start gap-12 ${product.image ? "lg:grid-cols-2" : ""}`}>
            <div>
              <h1 className="text-h1">{product.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{product.summary}</p>
              {product.features.length > 0 && (
                <ul className="mt-8 space-y-3">
                  {product.features.map((f) => (
                    <li key={f} className="flex gap-3 text-base text-ink">
                      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-ink" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={quoteHref(product.slug)}>Get a quote for this film</ButtonLink>
                <ButtonLink href={cat.href} variant="secondary">
                  More {cat.title.toLowerCase()} films
                </ButtonLink>
              </div>
            </div>
            {product.image && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface">
                <Image src={product.image} alt={product.title} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
            )}
          </div>
        </Container>
      </div>

      {(showBody || product.specs.length > 0) && (
        <Section>
          <Container className={showBody ? "grid gap-12 lg:grid-cols-[1fr_380px]" : ""}>
            {showBody && <RichText content={product.body} />}
            {product.specs.length > 0 && (
              <aside aria-labelledby="specs-title" className={`h-fit rounded-lg border border-line bg-white p-6 ${showBody ? "lg:sticky lg:top-24" : "max-w-xl"}`}>
                <h2 id="specs-title" className="text-title">Specifications</h2>
                <table className="mt-4 w-full text-ui" data-testid="spec-table">
                  <tbody>
                    {product.specs.map((s) => (
                      <tr key={s.label} className="border-b border-line last:border-0">
                        <th scope="row" className="py-3 pr-4 text-left font-normal text-muted">{s.label}</th>
                        <td className="py-3 text-right font-medium tabular-nums text-ink">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </aside>
            )}
          </Container>
        </Section>
      )}

      {product.gallery.length > 0 && (
        <Section tone="surface">
          <Container>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {product.gallery.filter(Boolean).map((src) => (
                <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image src={src!} alt="" fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {related.length > 0 && (
        <Section tone="surface">
          <Container>
            <SectionHeading title={`Other ${cat.title.toLowerCase()} films`} />
            <div className="mt-10">
              <ProductGrid products={related} />
            </div>
          </Container>
        </Section>
      )}
      <CtaBand />
    </>
  );
}

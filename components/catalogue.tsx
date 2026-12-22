import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/product-card";
import { CtaBand, PageHeader } from "@/components/sections";
import { categories, getProducts, type Category } from "@/lib/content";

/** Shared by /products (all), /automotive and /architectural. */
export async function Catalogue({ only }: { only?: Category }) {
  const products = await getProducts();
  const keys = only ? [only] : (Object.keys(categories) as Category[]);
  return (
    <>
      <PageHeader
        title={only ? `${categories[only].title} films` : "Window film for cars and buildings"}
        intro={only ? categories[only].intro : "Browse our range, then ask us for a quote. We'll recommend the right film for your car or building."}
      />
      {keys.map((key, i) => (
        <Section key={key} id={key} tone={i % 2 ? "surface" : "paper"}>
          <Container>
            {!only && <SectionHeading title={categories[key].audience} intro={categories[key].intro} />}
            <div className={only ? "" : "mt-10"}>
              <ProductGrid products={products.filter((p) => p.category === key)} />
            </div>
          </Container>
        </Section>
      ))}
      <CtaBand />
    </>
  );
}

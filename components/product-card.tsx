import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductSummary } from "@/lib/content";
import { categories } from "@/lib/content";

// Stand-in until product photos arrive: five flat film shades, light to dark.
const shades = ["bg-ink/5", "bg-ink/20", "bg-ink/35", "bg-ink/50", "bg-ink/70"];

export function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full gap-4 overflow-hidden rounded-lg border border-line bg-white p-3 transition-colors hover:border-ink/30 sm:flex-col sm:gap-0 sm:p-0"
      data-testid="product-card"
    >
      <div className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-surface sm:h-auto sm:w-full sm:rounded-none ${product.image ? "sm:aspect-4/3" : "sm:aspect-[3/1]"}`}>
        {product.image ? (
          <Image src={product.image} alt="" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 96px" className="object-cover" />
        ) : (
          <div aria-hidden className="absolute inset-0 grid grid-cols-5">
            {shades.map((s) => (
              <span key={s} className={s} />
            ))}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center sm:justify-start sm:p-6">
        <p className="text-label uppercase text-muted">{categories[product.category].title}</p>
        <h3 className="mt-1 text-title text-ink sm:mt-2">{product.title}</h3>
        <p className="mt-2 hidden flex-1 text-base leading-relaxed text-ink-2 sm:block">{product.summary}</p>
        <span className="mt-5 hidden items-center gap-1.5 text-ui font-medium text-ink sm:inline-flex">
          View product <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
      <ArrowRight aria-hidden className="mr-1 size-4 shrink-0 self-center text-muted sm:hidden" />
    </Link>
  );
}

export function ProductGrid({ products }: { products: ProductSummary[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

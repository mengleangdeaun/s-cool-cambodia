import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { cacheLife } from "next/cache";
import { getProducts, getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/site";

async function Header() {
  "use cache";
  cacheLife("max");
  const products = await getProducts();
  return <SiteHeader products={products.map(({ slug, title, category }) => ({ slug, title, category }))} />;
}

async function Footer() {
  "use cache";
  cacheLife("max");
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  return (
    <>
      <SiteFooter settings={settings} products={products} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: settings.companyName,
          url: siteUrl,
          description: settings.description || undefined,
          telephone: settings.phones[0] || undefined,
          email: settings.email || undefined,
          ...(settings.locations.length === 1
            ? {
                address: settings.locations[0].address || undefined,
                hasMap: settings.locations[0].mapUrl || undefined,
              }
            : settings.locations.length > 1
              ? {
                  department: settings.locations.map((loc) => ({
                    "@type": "LocalBusiness",
                    name: `${settings.companyName} — ${loc.name}`,
                    address: loc.address || undefined,
                    telephone: loc.phone || settings.phones[0] || undefined,
                    hasMap: loc.mapUrl || undefined,
                  })),
                }
              : {}),
          sameAs: settings.social.map((s) => s.url),
        }}
      />
    </>
  );
}

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

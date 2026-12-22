export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.scool-cambodia.com").replace(/\/$/, "");

export const primaryNav = [
  { label: "Technology", href: "/technology" },
  { label: "Projects", href: "/projects" },
  { label: "Warranty", href: "/warranty" },
  { label: "About", href: "/about" },
] as const;

export const companyNav = [
  { label: "About us", href: "/about" },
  { label: "Technology", href: "/technology" },
  { label: "Warranty", href: "/warranty" },
  { label: "Projects", href: "/projects" },
  { label: "News & events", href: "/news" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export function quoteHref(productSlug?: string) {
  return productSlug ? `/contact?product=${encodeURIComponent(productSlug)}` : "/contact";
}

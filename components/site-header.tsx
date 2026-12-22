"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { primaryNav } from "@/lib/site";

export type NavProduct = { slug: string; title: string; category: "automotive" | "architectural" };

const groups = [
  { key: "automotive", title: "Automotive", href: "/automotive" },
  { key: "architectural", title: "Architectural", href: "/architectural" },
] as const;

export function SiteHeader({ products }: { products: NavProduct[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false); // desktop products menu
  const [drawerOpen, setDrawerOpen] = useState(false); // mobile drawer
  const menuRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const drawerId = useId();

  const close = () => {
    setMenuOpen(false);
    setDrawerOpen(false);
  };

  // Close both menus on any navigation, including browser back/forward.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    close();
  }

  // While the drawer is open, the page behind it is inert and focus starts in the drawer.
  useEffect(() => {
    if (!drawerOpen) return;
    const behind = [document.getElementById("main"), document.querySelector("footer")].filter((el): el is HTMLElement => el !== null);
    behind.forEach((el) => (el.inert = true));
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus();
    const toggle = toggleRef.current;
    return () => {
      behind.forEach((el) => (el.inert = false));
      toggle?.focus();
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!menuOpen && !drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onClick = (e: MouseEvent) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
      document.body.style.overflow = "";
    };
  }, [menuOpen, drawerOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const productsActive = ["/products", "/automotive", "/architectural"].some(isActive);

  const linkClass = (active: boolean) =>
    `relative inline-flex h-16 items-center text-ui transition-colors hover:text-ink ${
      active ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-brand" : "text-ink-2"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="S-COOL Cambodia home" onClick={close}>
          <Logo />
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <div
            ref={menuRef}
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenuOpen(false);
            }}
          >
            <button
              type="button"
              className={`${linkClass(productsActive)} gap-1`}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((o) => !o)}
            >
              Products <ChevronDown aria-hidden className={`size-4 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
            </button>
            {menuOpen && (
              <div id={menuId} className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 rounded-b-lg border border-t-0 border-line bg-white p-6">
                <div className="grid grid-cols-2 gap-8">
                  {groups.map((g) => (
                    <div key={g.key}>
                      <Link href={g.href} onClick={close} className="text-label uppercase text-muted hover:text-ink">
                        {g.title}
                      </Link>
                      <ul className="mt-3 space-y-1">
                        {products
                          .filter((p) => p.category === g.key)
                          .map((p) => (
                            <li key={p.slug}>
                              <Link href={`/products/${p.slug}`} onClick={close} className="-mx-2 block rounded-md px-2 py-1.5 text-ui text-ink hover:bg-surface">
                                {p.title}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-line pt-4">
                  <Link href="/products" onClick={close} className="text-ui font-medium text-ink underline decoration-brand decoration-2 underline-offset-4">
                    View products
                  </Link>
                </div>
              </div>
            )}
          </div>
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(isActive(item.href))} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href="/contact" className="h-10">
              Get a quote
            </ButtonLink>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md border border-line lg:hidden"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            onClick={() => setDrawerOpen((o) => !o)}
          >
            {drawerOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      {drawerOpen && (
        <nav ref={drawerRef} id={drawerId} aria-label="Mobile" className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-line bg-paper lg:hidden">
          <Container className="py-6">
            {groups.map((g) => (
              <div key={g.key} className="mb-6">
                <Link href={g.href} onClick={close} className="text-label uppercase text-muted">
                  {g.title}
                </Link>
                <ul className="mt-2">
                  {products
                    .filter((p) => p.category === g.key)
                    .map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} onClick={close} className="block border-b border-line py-3 text-lg text-ink">
                          {p.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
            <ul>
              {[{ label: "All products", href: "/products" }, ...primaryNav, { label: "News & events", href: "/news" }, { label: "Careers", href: "/careers" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} className="block border-b border-line py-3 text-lg text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact" onClick={close} className="mt-6 w-full">
              Get a quote
            </ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  );
}

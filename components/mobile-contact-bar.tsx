"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

/** Phones only: call and quote stay in the thumb zone. /contact has its own call row. */
export function MobileContactBar({ phone }: { phone?: string }) {
  if (usePathname() === "/contact") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-paper px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
      {phone && (
        <a
          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-ink/15 bg-white text-ui font-medium text-ink"
        >
          <Phone aria-hidden className="size-4" /> Call us
        </a>
      )}
      <ButtonLink href="/contact" className="flex-1">
        Get a quote
      </ButtonLink>
    </div>
  );
}

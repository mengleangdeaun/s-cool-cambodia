import Image from "next/image";

/**
 * Official S-COOL logo, mark-only lockup (public/brand/logo-mark.svg): the full
 * logo.svg minus its tagline, which is unreadable at header size. The slogan is set
 * as real text in the footer instead.
 *
 * The height is fixed by CSS and the width follows the SVG's own proportions
 * (`w-auto`), so the logo is never stretched. The width/height props only
 * reserve space while it loads, at the SVG viewBox ratio (about 2.1:1).
 *
 * `light` is for dark backgrounds (footer): it renders the logo in white.
 * If you have a dedicated light version, save it as public/brand/logo-light.svg
 * and use `src={light ? "/brand/logo-light.svg" : "/brand/logo.svg"}` instead of the filter.
 */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.svg"
      alt="S-COOL Cambodia"
      width={85}
      height={40}
      loading="eager"
      className={`h-8 w-auto md:h-9 ${light ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}

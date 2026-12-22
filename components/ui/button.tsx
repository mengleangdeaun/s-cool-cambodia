import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost-light" | "dark" | "ghost-dark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 h-11 text-ui font-medium transition-colors focus-visible:outline-2 disabled:opacity-60";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-ink hover:bg-brand-hover",
  secondary: "border border-ink/15 bg-white text-ink hover:border-ink/40",
  "ghost-light": "border border-white/25 text-white hover:border-white/60",
  // For use on the yellow brand band, where a yellow button would vanish.
  dark: "bg-ink text-white hover:bg-ink-2",
  "ghost-dark": "border border-ink/30 text-ink hover:border-ink",
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

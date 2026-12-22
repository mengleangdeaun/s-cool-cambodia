import type { ComponentProps } from "react";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`} {...props} />;
}

export function Section({ className = "", tone = "paper", ...props }: ComponentProps<"section"> & { tone?: "paper" | "surface" | "ink" | "brand" }) {
  const tones = {
    paper: "bg-paper",
    surface: "bg-surface",
    ink: "bg-ink text-white",
    brand: "bg-brand text-ink",
  };
  return <section className={`py-16 md:py-24 ${tones[tone]} ${className}`} {...props} />;
}

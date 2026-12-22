import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "S-COOL Cambodia | Window Film for Cars and Buildings",
    template: "%s | S-COOL Cambodia",
  },
  description:
    "Heat-rejecting ceramic window film, paint protection film and safety film for cars, homes and buildings in Cambodia. Part of S-COOL, Singapore, since 2007.",
  openGraph: { type: "website", siteName: "S-COOL Cambodia", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}

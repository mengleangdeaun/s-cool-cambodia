import type { Metadata } from "next";
import { Catalogue } from "@/components/catalogue";

export const metadata: Metadata = {
  title: "Products",
  description: "Automotive and architectural window films: heat protection, paint protection, windshield, safety, decorative and smart film.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return <Catalogue />;
}

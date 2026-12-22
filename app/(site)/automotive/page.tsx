import type { Metadata } from "next";
import { Catalogue } from "@/components/catalogue";

export const metadata: Metadata = {
  title: "Automotive films",
  description: "Heat protection window film, paint protection film and windshield protection film for cars in Cambodia.",
  alternates: { canonical: "/automotive" },
};

export default function AutomotivePage() {
  return <Catalogue only="automotive" />;
}

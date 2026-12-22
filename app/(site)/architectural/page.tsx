import type { Metadata } from "next";
import { Catalogue } from "@/components/catalogue";

export const metadata: Metadata = {
  title: "Architectural films",
  description: "Solar control, safety and security, decorative and smart film for homes, offices and buildings in Cambodia.",
  alternates: { canonical: "/architectural" },
};

export default function ArchitecturalPage() {
  return <Catalogue only="architectural" />;
}

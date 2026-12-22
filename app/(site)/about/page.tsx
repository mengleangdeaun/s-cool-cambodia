import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { CtaBand, PageHeader } from "@/components/sections";
import { WhatDrivesUs } from "@/components/sections/what-drives-us";
import { getAbout } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const a = await getAbout();
  return { title: a.seo.title || a.title, description: a.seo.description || a.intro || undefined, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const a = await getAbout();
  return (
    <>
      <PageHeader title={a.title} intro={a.intro} />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_440px]">
          <RichText content={a.story} />
          {a.image && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image src={a.image} alt="" fill sizes="440px" className="object-cover" />
            </div>
          )}
        </Container>
      </Section>
      <WhatDrivesUs statements={a.statements} />
      <CtaBand />
    </>
  );
}

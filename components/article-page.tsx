import Image from "next/image";
import { Container, Section } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { CtaBand, PageHeader } from "@/components/sections";
import type { RichText as Tree } from "@/lib/content";

/** Template for simple editorial pages (Technology, Warranty, …). */
export function ArticlePage({ meta, title, intro, image, body, children }: { meta?: string; title: string; intro?: string; image?: string | null; body: Tree; children?: React.ReactNode }) {
  return (
    <>
      <PageHeader meta={meta} title={title} intro={intro} />
      <Section>
        <Container>
          {image && (
            <div className="relative mb-14 aspect-[21/9] overflow-hidden rounded-lg">
              <Image src={image} alt="" fill sizes="1200px" className="object-cover" />
            </div>
          )}
          <RichText content={body} />
          {children}
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}

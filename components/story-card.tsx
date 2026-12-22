import Image from "next/image";
import Link from "next/link";

export function StoryCard({ href, title, meta, summary, cover }: { href: string; title: string; meta?: string; summary?: string; cover?: string | null }) {
  return (
    <Link href={href} className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-colors hover:border-ink/30">
      <div className="relative aspect-[16/10] bg-surface">
        {cover && <Image src={cover} alt="" fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover" />}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {meta && <p className="text-sm text-muted">{meta}</p>}
        <h2 className="mt-2 text-lg font-semibold text-ink group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">{title}</h2>
        {summary && <p className="mt-2 text-base leading-relaxed text-ink-2">{summary}</p>}
      </div>
    </Link>
  );
}

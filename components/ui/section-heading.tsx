export function SectionHeading({
  title,
  intro,
  light = false,
  as: Tag = "h2",
}: {
  title: string;
  intro?: string;
  light?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className="max-w-2xl">
      <Tag className={`${Tag === "h1" ? "text-h1" : "text-h2"} ${light ? "text-white" : "text-ink"}`}>{title}</Tag>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/75" : "text-ink-2"}`}>{intro}</p>}
    </div>
  );
}

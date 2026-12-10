import Link from "next/link";

/** Numaralı bölüm başlığı: "01 — Son İçerikler" + ince üst çizgi */
export default function SectionHeader({
  index,
  title,
  href,
  linkLabel = "Tümü",
}: {
  index: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 border-t-2 border-ink pt-4">
      <h2 className="flex items-baseline gap-4 font-display text-h2 font-bold">
        <span className="font-mono text-small font-normal tabular-nums text-accent">{index}</span>
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="group kicker flex shrink-0 items-center gap-2 text-ink hover:text-accent"
        >
          {linkLabel}
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      )}
    </div>
  );
}

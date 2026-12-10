import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, categoryMap, postsByCategory, type CategoryKey } from "@/data/content";
import { OverlayCard, StackCard } from "@/components/PostCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ kategori: c.key }));
}

type Props = { params: Promise<{ kategori: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const c = categoryMap[kategori as CategoryKey];
  return { title: c?.label ?? "Kategori" };
}

export default async function CategoryPage({ params }: Props) {
  const { kategori } = await params;
  const c = categoryMap[kategori as CategoryKey];
  if (!c) notFound();
  const list = postsByCategory(c.key);
  const [lead, ...rest] = list;
  const isReview = c.key.endsWith("incelemeleri");
  const avg = isReview ? Math.round(list.reduce((s, p) => s + (p.score ?? 0), 0) / list.length) : null;

  return (
    <div className="shell">
      <header className="grid-12 gap-y-6 border-b border-line pb-10 pt-10 md:pt-16">
        <div className="col-span-12 md:col-span-8">
          <div className="kicker mb-4 text-accent">{c.code} — Kategori</div>
          <h1 className="font-display text-display font-bold text-balance">{c.label}</h1>
          <p className="mt-5 max-w-[52ch] text-body text-muted">{c.description}</p>
        </div>
        <dl className="col-span-12 flex gap-10 self-end md:col-span-4 md:justify-end">
          <div>
            <dt className="kicker text-muted">İçerik</dt>
            <dd className="mt-1 font-display text-h1 font-bold tabular-nums">{list.length}</dd>
          </div>
          {avg != null && (
            <div>
              <dt className="kicker text-muted">Ort. puan</dt>
              <dd className="mt-1 font-display text-h1 font-bold tabular-nums">{avg}</dd>
            </div>
          )}
        </dl>
      </header>

      {lead && (
        <section className="mt-10">
          <OverlayCard post={lead} ratio="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" large />
        </section>
      )}

      <section className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <StackCard key={p.slug} post={p} i={i} />
        ))}
      </section>
    </div>
  );
}

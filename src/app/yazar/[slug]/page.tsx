import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { authorMap, authors, postsByAuthor } from "@/data/content";
import { Monogram } from "@/components/Byline";
import { StackCard } from "@/components/PostCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return authors.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: authorMap[slug]?.name ?? "Yazar" };
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const a = authorMap[slug];
  if (!a) notFound();
  const list = postsByAuthor(a.slug);
  const scored = list.filter((p) => p.score != null);

  return (
    <div className="shell">
      <header className="grid-12 gap-y-6 border-b border-line pb-10 pt-10 md:pt-16">
        <div className="col-span-12 flex items-start gap-6 md:col-span-8">
          <Monogram author={a} size={88} />
          <div>
            <div className="kicker mb-3 text-accent">Yazar künyesi — {a.role}</div>
            <h1 className="font-display text-h1 font-bold">{a.name}</h1>
            <p className="mt-4 max-w-[52ch] text-body text-muted">{a.bio}</p>
          </div>
        </div>
        <dl className="col-span-12 flex gap-10 self-end md:col-span-4 md:justify-end">
          <div>
            <dt className="kicker text-muted">Yazı</dt>
            <dd className="mt-1 font-display text-h1 font-bold tabular-nums">{list.length}</dd>
          </div>
          {scored.length > 0 && (
            <div>
              <dt className="kicker text-muted">İnceleme</dt>
              <dd className="mt-1 font-display text-h1 font-bold tabular-nums">{scored.length}</dd>
            </div>
          )}
        </dl>
      </header>
      <section className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <StackCard key={p.slug} post={p} i={i} />
        ))}
      </section>
    </div>
  );
}

import Link from "next/link";
import {
  authors,
  categories,
  featuredPost,
  postsByAuthor,
  postsByCategory,
  sortedPosts,
} from "@/data/content";
import Cover from "@/components/Cover";
import ScoreBadge from "@/components/ScoreBadge";
import Byline from "@/components/Byline";
import SectionHeader from "@/components/SectionHeader";
import AuthorCard from "@/components/AuthorCard";
import { OverlayCard, RowCard, StackCard } from "@/components/PostCard";
import { categoryMap } from "@/data/content";

export default function HomePage() {
  const hero = featuredPost;
  const rest = sortedPosts.filter((p) => p.slug !== hero.slug);
  const gundem = rest.slice(0, 4);
  const latest = rest.slice(4, 10);
  const topScores = sortedPosts.filter((p) => p.score != null).sort((a, b) => b.score! - a.score!).slice(0, 5);

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="shell grid-12 gap-y-8 pt-6 md:pt-10">
        <article className="reveal group relative col-span-12 lg:col-span-8">
          <Cover
            src={hero.image.src}
            alt={hero.image.alt}
            focal={hero.image.focal}
            ratio="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/10]"
            shade
            eager
          >
            <div className="absolute inset-x-0 bottom-0 z-[1] p-5 sm:p-8">
              <div className="kicker mb-4 flex items-center gap-2 text-white/80">
                <span className="bg-accent px-1.5 py-1 text-accent-ink">Öne Çıkan</span>
                <span>{categoryMap[hero.category].label}</span>
                {hero.meta && <span className="hidden sm:inline">/ {hero.meta}</span>}
              </div>
              <div className="flex items-end justify-between gap-6">
                <h1 className="line-clamp-4 max-w-[28ch] font-display text-h1 font-bold text-white text-balance 2xl:text-display">
                  <Link href={`/icerik/${hero.slug}/`} className="link-title after:absolute after:inset-0">
                    {hero.title}
                  </Link>
                </h1>
                {hero.score != null && (
                  <ScoreBadge score={hero.score} size="md" className="relative z-10" />
                )}
              </div>
              <p className="mt-4 hidden max-w-[60ch] text-body text-white/80 xl:line-clamp-2">{hero.excerpt}</p>
              <div className="mt-5">
                <Byline authorSlug={hero.author} date={hero.date} readMinutes={hero.readMinutes} tone="inverse" />
              </div>
            </div>
          </Cover>
        </article>

        <aside className="col-span-12 flex flex-col lg:col-span-4" aria-label="Gündem">
          <div className="kicker mb-4 flex items-center justify-between border-t-2 border-ink pt-3 text-ink">
            <span>Gündem</span>
            <span className="text-muted">{new Date(hero.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}</span>
          </div>
          <div className="flex flex-col">
            {gundem.map((p, i) => (
              <RowCard key={p.slug} post={p} i={i + 1} />
            ))}
          </div>
        </aside>
      </section>

      {/* ───────── 01 SON İÇERİKLER ───────── */}
      <section className="shell mt-20">
        <SectionHeader index="01" title="Son İçerikler" />
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((p, i) => (
            <StackCard key={p.slug} post={p} i={i} />
          ))}
        </div>
      </section>

      {/* ───────── 02 PUAN TABLOSU ───────── */}
      <section className="shell mt-20 grid-12 gap-y-8">
        <div className="col-span-12 lg:col-span-4">
          <SectionHeader index="02" title="En Yüksek Puanlar" />
          <p className="max-w-sm text-small text-muted">
            Oyun ve ürün incelemelerimizin tamamı 100 üzerinden puanlanır. Puan, metnin özetidir; yerine geçmez.
          </p>
        </div>
        <ol className="col-span-12 border-t-2 border-ink lg:col-span-8 lg:border-t-0">
          {topScores.map((p, i) => (
            <li key={p.slug} className="group relative grid grid-cols-[2rem_1fr_auto] items-center gap-4 border-b border-line py-4 sm:grid-cols-[2.5rem_7rem_1fr_auto]">
              <span className="font-mono text-small tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <Cover src={p.image.src} alt="" focal={p.image.focal} ratio="aspect-[16/10]" className="hidden sm:block" />
              <div className="min-w-0">
                <div className="kicker mb-1 text-muted">
                  {categoryMap[p.category].short} / {p.meta}
                </div>
                <Link href={`/icerik/${p.slug}/`} className="link-title font-display text-h3 font-semibold after:absolute after:inset-0">
                  {p.title}
                </Link>
              </div>
              <ScoreBadge score={p.score!} size="sm" />
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── 03 KATEGORİLER ───────── */}
      <section className="shell mt-20">
        <SectionHeader index="03" title="Kategoriler" />
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
          {categories.map((c, ci) => {
            const list = postsByCategory(c.key);
            const [lead, ...others] = list;
            if (!lead) return null;
            return (
              <div key={c.key} className="flex flex-col">
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h3 className="flex items-baseline gap-3 font-display text-h3 font-bold">
                    <span className="kicker text-accent">{c.code}</span>
                    <Link href={`/${c.key}/`} className="hover:text-accent">
                      {c.label}
                    </Link>
                  </h3>
                  <Link href={`/${c.key}/`} className="kicker text-muted hover:text-ink">
                    {list.length} içerik →
                  </Link>
                </div>
                <OverlayCard post={lead} ratio="aspect-[16/10]" i={ci} />
                <div className="mt-5 flex flex-col">
                  {others.slice(0, 2).map((p, i) => (
                    <RowCard key={p.slug} post={p} i={ci + i + 1} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ───────── 04 YAZARLAR ───────── */}
      <section className="shell mt-20">
        <SectionHeader index="04" title="Yazar Künyeleri" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {authors.map((a, i) => (
            <AuthorCard key={a.slug} author={a} count={postsByAuthor(a.slug).length} i={i} />
          ))}
        </div>
      </section>
    </>
  );
}

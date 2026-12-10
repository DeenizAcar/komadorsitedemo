import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  authorMap,
  categoryMap,
  placeholderBody,
  postMap,
  posts,
  postsByAuthor,
  postsByCategory,
} from "@/data/content";
import Cover from "@/components/Cover";
import ScoreBadge from "@/components/ScoreBadge";
import Byline from "@/components/Byline";
import AuthorCard from "@/components/AuthorCard";
import SectionHeader from "@/components/SectionHeader";
import { StackCard } from "@/components/PostCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: postMap[slug]?.title ?? "İçerik" };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = postMap[slug];
  if (!post) notFound();
  const cat = categoryMap[post.category];
  const author = authorMap[post.author];
  const related = postsByCategory(post.category)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <article>
      {/* Kapak: sabit oran + odak + alttan gradyan; başlık görselin üzerinde okunaklı */}
      <div className="shell pt-6 md:pt-10">
        <Cover
          src={post.image.src}
          alt={post.image.alt}
          focal={post.image.focal}
          ratio="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
          shade
          eager
        >
          <header className="absolute inset-x-0 bottom-0 z-[1] p-5 sm:p-8 lg:p-10">
            <div className="kicker mb-4 flex flex-wrap items-center gap-2 text-white/80">
              <Link href={`/${cat.key}/`} className="bg-accent px-1.5 py-1 text-accent-ink">
                {cat.label}
              </Link>
              {post.meta && <span>{post.meta}</span>}
            </div>
            <h1 className="max-w-[24ch] font-display text-h1 font-bold text-white text-balance lg:text-display">
              {post.title}
            </h1>
          </header>
        </Cover>
      </div>

      <div className="shell grid-12 mt-8 gap-y-10">
        {/* Sol: meta / künye sütunu */}
        <aside className="col-span-12 lg:col-span-3">
          <div className="lg:sticky lg:top-24">
            <Byline authorSlug={post.author} date={post.date} readMinutes={post.readMinutes} />
            {post.score != null && (
              <div className="mt-6 border-t border-line pt-6">
                <ScoreBadge score={post.score} size="lg" />
              </div>
            )}
          </div>
        </aside>

        {/* Orta: metin sütunu (~68 karakter) */}
        <div className="col-span-12 lg:col-span-7 xl:col-span-6">
          <p className="mb-8 font-display text-h3 font-medium text-ink text-pretty">{post.excerpt}</p>
          <div className="prose-k max-w-[68ch]">
            {placeholderBody.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
            <h2 className="mb-4 mt-10 font-display text-h2 font-bold text-ink">Yer tutucu ara başlık</h2>
            {placeholderBody.slice(0, 2).map((t, i) => (
              <p key={`b${i}`}>{t}</p>
            ))}
          </div>

          {post.score != null && (
            <section aria-label="Değerlendirme" className="mt-12 border-2 border-ink">
              <div className="flex flex-wrap items-center justify-between gap-6 border-b border-line p-6">
                <ScoreBadge score={post.score} size="lg" />
                <p className="max-w-xs text-small text-muted">Yer tutucu sonuç cümlesi: incelemenin tek cümlelik hükmü.</p>
              </div>
              <div className="grid sm:grid-cols-2">
                <div className="p-6 sm:border-r sm:border-line">
                  <div className="kicker mb-3 text-ink">+ Artılar</div>
                  <ul className="space-y-2 text-small text-ink-2">
                    <li>Yer tutucu artı madde</li>
                    <li>Yer tutucu artı madde</li>
                    <li>Yer tutucu artı madde</li>
                  </ul>
                </div>
                <div className="border-t border-line p-6 sm:border-t-0">
                  <div className="kicker mb-3 text-ink">− Eksiler</div>
                  <ul className="space-y-2 text-small text-ink-2">
                    <li>Yer tutucu eksi madde</li>
                    <li>Yer tutucu eksi madde</li>
                  </ul>
                </div>
              </div>
            </section>
          )}

          {author && (
            <div className="mt-12">
              <div className="kicker mb-3 text-muted">Yazar künyesi</div>
              <AuthorCard author={author} count={postsByAuthor(author.slug).length} />
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="shell mt-20">
          <SectionHeader index="→" title={`Diğer ${cat.label}`} href={`/${cat.key}/`} />
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <StackCard key={p.slug} post={p} i={i} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

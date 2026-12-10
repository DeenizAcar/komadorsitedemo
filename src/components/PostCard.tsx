import Link from "next/link";
import { categoryMap, type Post } from "@/data/content";
import Cover from "./Cover";
import ScoreBadge from "./ScoreBadge";
import Byline from "./Byline";

const href = (p: Post) => `/icerik/${p.slug}/`;

function Kicker({ post, inverse = false }: { post: Post; inverse?: boolean }) {
  const c = categoryMap[post.category];
  return (
    <div className={`kicker flex items-center gap-2 ${inverse ? "text-white/80" : "text-muted"}`}>
      <span className="text-accent">■</span>
      <span>{c.short}</span>
      {post.meta && (
        <>
          <span aria-hidden>/</span>
          <span>{post.meta}</span>
        </>
      )}
    </div>
  );
}

/** Dikey kart: görsel üstte (16:10), metin altta */
export function StackCard({ post, i = 0, showExcerpt = true }: { post: Post; i?: number; showExcerpt?: boolean }) {
  return (
    <article className="reveal group relative flex flex-col" style={{ ["--i" as string]: i }}>
      <Cover src={post.image.src} alt={post.image.alt} focal={post.image.focal} ratio="aspect-[16/10]">
        {post.score != null && (
          <div className="absolute left-3 top-3">
            <ScoreBadge score={post.score} size="sm" />
          </div>
        )}
      </Cover>
      <div className="mt-4 flex flex-1 flex-col gap-2.5">
        <Kicker post={post} />
        <h3 className="font-display text-h3 font-semibold text-ink text-balance">
          <Link href={href(post)} className="link-title after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        {showExcerpt && <p className="line-clamp-2 text-small text-muted">{post.excerpt}</p>}
        <div className="mt-auto pt-1">
          <Byline authorSlug={post.author} date={post.date} readMinutes={post.readMinutes} />
        </div>
      </div>
    </article>
  );
}

/** Yatay satır: küçük görsel (4:3) solda */
export function RowCard({ post, i = 0, index }: { post: Post; i?: number; index?: number }) {
  return (
    <article
      className="reveal group relative grid grid-cols-[auto_1fr] items-start gap-4 border-t border-line py-4 first:border-t-0 first:pt-0"
      style={{ ["--i" as string]: i }}
    >
      {index != null ? (
        <span className="w-8 font-mono text-small tabular-nums text-muted">{String(index).padStart(2, "0")}</span>
      ) : (
        <Cover src={post.image.src} alt={post.image.alt} focal={post.image.focal} ratio="aspect-[4/3]" className="w-24 sm:w-28" />
      )}
      <div className="flex min-w-0 flex-col gap-1.5">
        <Kicker post={post} />
        <h3 className="font-display text-[1.0625rem] font-semibold leading-snug text-ink">
          <Link href={href(post)} className="link-title after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <div className="flex items-center gap-3">
          <Byline authorSlug={post.author} date={post.date} showAvatar={false} />
          {post.score != null && (
            <span className="ml-auto font-mono text-small font-medium tabular-nums text-ink">
              {post.score}
              <span className="text-muted">/100</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/** Görsel üzerinde metin: alttan gradyan ile okunaklı başlık */
export function OverlayCard({
  post,
  ratio = "aspect-[4/5] sm:aspect-[16/11]",
  i = 0,
  large = false,
}: {
  post: Post;
  ratio?: string;
  i?: number;
  large?: boolean;
}) {
  return (
    <article className="reveal group relative" style={{ ["--i" as string]: i }}>
      <Cover src={post.image.src} alt={post.image.alt} focal={post.image.focal} ratio={ratio} shade>
        <div className="absolute inset-x-0 bottom-0 z-[1] flex flex-col gap-3 p-5 sm:p-6">
          <div className="flex items-end justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-3">
              <Kicker post={post} inverse />
              <h3
                className={`line-clamp-3 font-display font-semibold text-white text-balance ${large ? "text-h2" : "text-h3"}`}
              >
                <Link href={href(post)} className="link-title after:absolute after:inset-0">
                  {post.title}
                </Link>
              </h3>
            </div>
            {post.score != null && <ScoreBadge score={post.score} size={large ? "md" : "sm"} className="relative z-10" />}
          </div>
          <Byline authorSlug={post.author} date={post.date} readMinutes={post.readMinutes} tone="inverse" />
        </div>
      </Cover>
    </article>
  );
}

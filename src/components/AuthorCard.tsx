import Link from "next/link";
import type { Author } from "@/data/content";
import { Monogram } from "./Byline";

/** Yazar künyesi kartı */
export default function AuthorCard({ author, count, i = 0 }: { author: Author; count: number; i?: number }) {
  return (
    <article
      className="reveal group relative flex h-full flex-col gap-4 border border-line bg-surface p-5 transition-colors hover:border-ink"
      style={{ ["--i" as string]: i }}
    >
      <div className="flex items-center gap-3">
        <Monogram author={author} size={44} />
        <div className="min-w-0">
          <h3 className="font-display text-h3 font-semibold">
            <Link href={`/yazar/${author.slug}/`} className="link-title after:absolute after:inset-0">
              {author.name}
            </Link>
          </h3>
          <div className="kicker mt-1 text-accent">{author.role}</div>
        </div>
      </div>
      <p className="text-small text-muted">{author.bio}</p>
      <div className="kicker mt-auto flex justify-between border-t border-line pt-3 text-muted">
        <span>{count} yazı</span>
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </div>
    </article>
  );
}

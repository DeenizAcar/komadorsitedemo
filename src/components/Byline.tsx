import Link from "next/link";
import { authorMap, type Author } from "@/data/content";
import { formatDate, initials } from "@/lib/format";

export function Monogram({ author, size = 28 }: { author: Author; size?: number }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center bg-ink font-mono font-medium text-bg"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials(author.name)}
    </span>
  );
}

/** Kartlarda ve yazı başında kullanılan kısa künye satırı */
export default function Byline({
  authorSlug,
  date,
  readMinutes,
  tone = "default",
  showAvatar = true,
}: {
  authorSlug: string;
  date: string;
  readMinutes?: number;
  tone?: "default" | "inverse";
  showAvatar?: boolean;
}) {
  const a = authorMap[authorSlug];
  const muted = tone === "inverse" ? "text-white/70" : "text-muted";
  const strong = tone === "inverse" ? "text-white" : "text-ink";
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 whitespace-nowrap text-small ${muted}`}>
      {showAvatar && a && <Monogram author={a} size={24} />}
      {a && (
        <Link href={`/yazar/${a.slug}/`} className={`relative z-10 font-medium hover:underline ${strong}`}>
          {a.name}
        </Link>
      )}
      <span aria-hidden>·</span>
      <time dateTime={date}>{formatDate(date)}</time>
      {readMinutes ? (
        <>
          <span aria-hidden>·</span>
          <span>{readMinutes} dk</span>
        </>
      ) : null}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { categoryMap, sortedPosts } from "@/data/content";
import { formatDate, trLower } from "@/lib/format";
import { SearchIcon } from "./Header";

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = trLower(q.trim());
    if (!term) return sortedPosts.slice(0, 5);
    return sortedPosts.filter((p) =>
      trLower(`${p.title} ${p.excerpt} ${categoryMap[p.category].label} ${p.meta ?? ""}`).includes(term),
    );
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Sitede ara">
      <button
        type="button"
        aria-label="Aramayı kapat"
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="reveal relative mx-auto mt-[10vh] w-[min(42rem,calc(100%-2rem))] border border-line bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-5">
          <SearchIcon className="text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="İnceleme, haber, makale ara…"
            className="h-16 flex-1 bg-transparent font-display text-h3 text-ink outline-none placeholder:text-muted"
          />
          <kbd className="kicker border border-line px-1.5 py-1 text-muted">Esc</kbd>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          <div className="kicker px-5 pb-2 pt-4 text-muted">
            {q.trim() ? `${results.length} sonuç` : "Son eklenenler"}
          </div>
          {results.length === 0 ? (
            <p className="px-5 pb-6 text-small text-muted">“{q}” için sonuç bulunamadı.</p>
          ) : (
            <ul className="pb-2">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/icerik/${p.slug}/`}
                    onClick={onClose}
                    className="flex items-baseline gap-4 px-5 py-3 transition-colors hover:bg-bg"
                  >
                    <span className="kicker w-10 shrink-0 text-accent">{categoryMap[p.category].code}</span>
                    <span className="flex-1 text-small font-medium text-ink">{p.title}</span>
                    {p.score != null ? (
                      <span className="font-mono text-small tabular-nums text-ink">{p.score}</span>
                    ) : (
                      <span className="hidden font-mono text-micro text-muted sm:inline">{formatDate(p.date)}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

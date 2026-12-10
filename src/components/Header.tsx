"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/data/content";
import SearchOverlay from "./SearchOverlay";
import ThemeToggle from "./ThemeToggle";
import Wordmark from "./Wordmark";

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // "/" veya Ctrl/⌘+K ile arama
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75">
        <div className="shell flex h-16 items-center gap-6">
          <Link href="/" aria-label="Ana sayfa" className="shrink-0">
            <Wordmark />
          </Link>

          <nav aria-label="Kategoriler" className="hidden h-full lg:block">
            <ul className="flex h-full items-stretch">
              {categories.map((c) => {
                const active = pathname.startsWith(`/${c.key}`);
                return (
                  <li key={c.key} className="flex">
                    <Link
                      href={`/${c.key}/`}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center px-3.5 text-small font-medium transition-colors after:absolute after:inset-x-3.5 after:-bottom-px after:h-[2px] after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
                        active
                          ? "text-ink after:scale-x-100"
                          : "text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100"
                      }`}
                    >
                      {c.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 items-center gap-2.5 border border-line px-3 text-small text-muted transition-colors hover:border-ink hover:text-ink"
              aria-label="Ara"
            >
              <SearchIcon />
              <span className="hidden sm:inline">Ara</span>
              <kbd className="hidden font-mono text-micro text-muted sm:inline">/</kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center border border-line text-ink lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobil-menu"
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-4 bg-current transition-transform ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-4 bg-current transition-transform ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobil-menu" aria-label="Kategoriler" className="border-t border-line lg:hidden">
            <ul className="shell divide-y divide-line">
              {categories.map((c) => (
                <li key={c.key}>
                  <Link
                    href={`/${c.key}/`}
                    className="flex items-center justify-between py-4 font-display text-h3 font-semibold"
                  >
                    {c.label}
                    <span className="kicker text-muted">{c.code}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

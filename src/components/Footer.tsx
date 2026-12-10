import Link from "next/link";
import { categories } from "@/data/content";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="shell grid-12 gap-y-10 py-14">
        <div className="col-span-12 md:col-span-5">
          <Wordmark className="text-[2rem]" />
          <p className="mt-4 max-w-sm text-small text-muted">
            Oyun ve teknoloji üzerine incelemeler, makaleler ve haberler. Bu sayfa bir tasarım demosudur; tüm içerik yer
            tutucudur.
          </p>
        </div>
        <nav aria-label="Alt menü" className="col-span-6 md:col-span-3 md:col-start-7">
          <div className="kicker mb-4 text-muted">Kategoriler</div>
          <ul className="space-y-2.5 text-small">
            {categories.map((c) => (
              <li key={c.key}>
                <Link href={`/${c.key}/`} className="text-ink hover:text-accent">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-6 md:col-span-3">
          <div className="kicker mb-4 text-muted">Puanlama</div>
          <ul className="space-y-2.5 font-mono text-small tabular-nums text-ink">
            <li>90–100 · Başyapıt</li>
            <li>80–89 · Harika</li>
            <li>70–79 · İyi</li>
            <li>50–69 · Vasat</li>
            <li>0–49 · Zayıf</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 text-small text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Komador için hazırlanmış resmi olmayan tasarım konsepti — Deniz Acar</p>
          <p className="kicker">Yer tutucu içerik · {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}

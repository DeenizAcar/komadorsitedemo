import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24">
      <div className="kicker text-accent">404</div>
      <h1 className="mt-4 font-display text-display font-bold">Sayfa bulunamadı</h1>
      <p className="mt-4 text-muted">Aradığınız içerik taşınmış ya da hiç var olmamış olabilir.</p>
      <Link href="/" className="kicker mt-8 inline-block border-b-2 border-accent pb-1 text-ink">
        Ana sayfaya dön →
      </Link>
    </div>
  );
}

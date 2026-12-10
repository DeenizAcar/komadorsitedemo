# Komador — yeniden tasarım konsepti

Komador için hazırlanmış **resmi olmayan** bir tasarım demosu. Tüm içerik yer tutucudur; logo metin tabanlı bir muadildir.

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- `output: "export"` ile tamamen statik; GitHub Pages project page için `basePath`/`assetPrefix` = `/komadorsitedemo` (yalnızca production derlemede)
- Görseller `next/image` yerine düz `<img>` (+ `images.unoptimized: true`)

## İçeriği düzenleme

Başlıklar, özetler, yazarlar, puanlar ve görseller tek dosyada: [`src/data/content.ts`](src/data/content.ts).
Her görselin `focal` alanı CSS `object-position` olarak uygulanır (ör. `"50% 25%"` → üst çeyreğe odaklan), böylece yüz/başlık kırpılmaz.

## Tasarım sistemi

- **Renk:** tek vurgu rengi (sinyal turuncusu), açık/koyu temada CSS değişkenleriyle — `src/app/globals.css`
- **Tipografi:** Bricolage Grotesque (başlık), IBM Plex Sans (metin), IBM Plex Mono (etiket/puan); 6 basamaklı sabit ölçek (`display`, `h1`, `h2`, `h3`, `body`, `small`, `micro`)
- **Grid:** 12 sütun, 84rem maks. genişlik, numaralı bölüm başlıkları ve ince çizgilerle ayrılmış bloklar
- **Skor rozeti:** `src/components/ScoreBadge.tsx` — kare zemin, puan oranında halka, 3 boyut, karar etiketi (Başyapıt/Harika/İyi/Vasat/Zayıf)
- **Kapaklar:** `src/components/Cover.tsx` — sabit en-boy oranı + `object-fit: cover` + odak noktası + alttan koyu gradyan
- **Animasyon:** tek seferlik kısa yükselme, başlık altı çizgisi, görselde %3.5 yakınlaşma; `prefers-reduced-motion` desteklenir

## Komutlar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # statik çıktı: out/
```

`main` dalına her push'ta `.github/workflows/deploy.yml` siteyi GitHub Pages'e yayınlar
(repo ayarlarında **Pages → Source: GitHub Actions** seçili olmalı).

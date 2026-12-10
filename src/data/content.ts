/**
 * TÜM İÇERİK YER TUTUCUDUR.
 * Başlıkları, özetleri, yazarları ve görselleri buradan kendi örneklerinizle değiştirin.
 * Gerçek Komador makale metinleri kullanılmamıştır.
 *
 * Görsel kırpma: her görselin `focal` değeri CSS object-position olarak uygulanır.
 * "50% 25%" = yatayda ortala, dikeyde üst çeyreğe odaklan (yüz/başlık kesilmesin).
 */

export type CategoryKey = "oyun-incelemeleri" | "urun-incelemeleri" | "makaleler" | "haberler";

export type Category = {
  key: CategoryKey;
  label: string;
  short: string;
  code: string; // grid etiketlerinde kullanılan kısa kod
  description: string;
};

export const categories: Category[] = [
  {
    key: "oyun-incelemeleri",
    label: "Oyun İncelemeleri",
    short: "Oyun",
    code: "OYN",
    description: "Yeni çıkan ve gözden kaçan oyunlara 100 üzerinden puanlı, uzun soluklu bakışlar.",
  },
  {
    key: "urun-incelemeleri",
    label: "Ürün İncelemeleri",
    short: "Ürün",
    code: "ÜRN",
    description: "Donanım, çevre birimi ve cihazlar; test edilmiş, puanlanmış, karşılaştırılmış.",
  },
  {
    key: "makaleler",
    label: "Makaleler",
    short: "Makale",
    code: "MKL",
    description: "Oyun kültürü, sektör ve teknoloji üzerine görüş ve derinlemesine yazılar.",
  },
  {
    key: "haberler",
    label: "Haberler",
    short: "Haber",
    code: "HBR",
    description: "Oyun ve teknoloji dünyasından kısa, hızlı ve doğrulanmış gelişmeler.",
  },
];

export const categoryMap = Object.fromEntries(categories.map((c) => [c.key, c])) as Record<
  CategoryKey,
  Category
>;

export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
};

export const authors: Author[] = [
  {
    slug: "yazar-bir",
    name: "Örnek Yazar Bir",
    role: "Baş Editör",
    bio: "Yer tutucu biyografi. Yazarın uzmanlık alanı, ilgilendiği türler ve kısa bir tanıtım buraya gelir.",
  },
  {
    slug: "yazar-iki",
    name: "Örnek Yazar İki",
    role: "Donanım Editörü",
    bio: "Yer tutucu biyografi. Test metodolojisi ve incelediği ürün grupları hakkında iki cümle.",
  },
  {
    slug: "yazar-uc",
    name: "Örnek Yazar Üç",
    role: "Haber Editörü",
    bio: "Yer tutucu biyografi. Takip ettiği gündem başlıkları ve yazı yaklaşımı.",
  },
  {
    slug: "yazar-dort",
    name: "Örnek Yazar Dört",
    role: "Konuk Yazar",
    bio: "Yer tutucu biyografi. Kültür, tasarım ve oyun tarihi üzerine yazılar.",
  },
];

export const authorMap = Object.fromEntries(authors.map((a) => [a.slug, a])) as Record<string, Author>;

export type Post = {
  slug: string;
  category: CategoryKey;
  title: string;
  excerpt: string;
  author: string; // Author.slug
  date: string; // ISO
  readMinutes: number;
  image: { src: string; alt: string; focal?: string };
  score?: number; // yalnızca incelemeler, 0–100
  meta?: string; // platform / ürün grubu
  featured?: boolean;
};

const img = (seed: string) => `https://picsum.photos/seed/${seed}/1600/1000`;

export const posts: Post[] = [
  {
    slug: "ornek-oyun-incelemesi-01",
    category: "oyun-incelemeleri",
    title: "Örnek oyun incelemesi: açık dünyada geçen uzun soluklu bir macera",
    excerpt:
      "Yer tutucu özet. İncelemenin ana fikrini bir iki cümlede veren, okuru içeri çeken kısa bir giriş metni burada yer alır.",
    author: "yazar-bir",
    date: "2026-12-10",
    readMinutes: 14,
    image: { src: img("komador-hero-a"), alt: "Örnek kapak görseli", focal: "50% 30%" },
    score: 91,
    meta: "PC · PS5",
    featured: true,
  },
  {
    slug: "ornek-urun-incelemesi-01",
    category: "urun-incelemeleri",
    title: "Örnek ürün incelemesi: kablosuz oyuncu kulaklığı",
    excerpt: "Yer tutucu özet. Ürünün öne çıkan özelliği ve testlerde neyin dikkat çektiği kısaca anlatılır.",
    author: "yazar-iki",
    date: "2026-12-09",
    readMinutes: 9,
    image: { src: img("komador-urun-a"), alt: "Örnek ürün görseli", focal: "50% 45%" },
    score: 84,
    meta: "Kulaklık",
  },
  {
    slug: "ornek-haber-01",
    category: "haberler",
    title: "Örnek haber başlığı: yeni bir oyun duyurusu yapıldı",
    excerpt: "Yer tutucu özet. Haberin kim, ne, ne zaman sorularını yanıtlayan tek paragraflık giriş.",
    author: "yazar-uc",
    date: "2026-12-09",
    readMinutes: 3,
    image: { src: img("komador-haber-a"), alt: "Örnek haber görseli", focal: "50% 35%" },
  },
  {
    slug: "ornek-makale-01",
    category: "makaleler",
    title: "Örnek makale: bir türün son on yılına uzun bir bakış",
    excerpt: "Yer tutucu özet. Makalenin tezini ve okura vaat ettiği bakış açısını özetleyen metin.",
    author: "yazar-dort",
    date: "2026-12-08",
    readMinutes: 18,
    image: { src: img("komador-makale-a"), alt: "Örnek makale görseli", focal: "50% 40%" },
  },
  {
    slug: "ornek-oyun-incelemesi-02",
    category: "oyun-incelemeleri",
    title: "Örnek oyun incelemesi: küçük bir stüdyodan bulmaca-platform",
    excerpt: "Yer tutucu özet. Oyunun mekaniklerini ve neden önemli olduğunu anlatan kısa giriş.",
    author: "yazar-bir",
    date: "2026-12-07",
    readMinutes: 11,
    image: { src: img("komador-oyun-b"), alt: "Örnek kapak görseli", focal: "50% 25%" },
    score: 78,
    meta: "Switch 2 · PC",
  },
  {
    slug: "ornek-haber-02",
    category: "haberler",
    title: "Örnek haber başlığı: bir donanım üreticisi yeni serisini tanıttı",
    excerpt: "Yer tutucu özet. Duyurunun öne çıkan maddeleri ve fiyat/çıkış bilgisi.",
    author: "yazar-uc",
    date: "2026-12-07",
    readMinutes: 4,
    image: { src: img("komador-haber-b"), alt: "Örnek haber görseli", focal: "50% 50%" },
  },
  {
    slug: "ornek-urun-incelemesi-02",
    category: "urun-incelemeleri",
    title: "Örnek ürün incelemesi: mekanik klavye, uzun süreli kullanım",
    excerpt: "Yer tutucu özet. Bir ay kullanım sonrası izlenimler ve kimlere uygun olduğu.",
    author: "yazar-iki",
    date: "2026-12-06",
    readMinutes: 10,
    image: { src: img("komador-urun-b"), alt: "Örnek ürün görseli", focal: "50% 55%" },
    score: 72,
    meta: "Klavye",
  },
  {
    slug: "ornek-makale-02",
    category: "makaleler",
    title: "Örnek makale: oyunlarda ses tasarımı neden fark edilmez?",
    excerpt: "Yer tutucu özet. Konunun neden önemli olduğunu ve yazının nereye vardığını anlatan giriş.",
    author: "yazar-dort",
    date: "2026-12-05",
    readMinutes: 12,
    image: { src: img("komador-makale-b"), alt: "Örnek makale görseli", focal: "50% 30%" },
  },
  {
    slug: "ornek-oyun-incelemesi-03",
    category: "oyun-incelemeleri",
    title: "Örnek oyun incelemesi: iddialı ama dengesiz bir strateji oyunu",
    excerpt: "Yer tutucu özet. Güçlü ve zayıf yanların dengesini anlatan kısa değerlendirme.",
    author: "yazar-bir",
    date: "2026-12-04",
    readMinutes: 13,
    image: { src: img("komador-oyun-c"), alt: "Örnek kapak görseli", focal: "50% 35%" },
    score: 58,
    meta: "PC",
  },
  {
    slug: "ornek-haber-03",
    category: "haberler",
    title: "Örnek haber başlığı: popüler bir seriye büyük güncelleme geliyor",
    excerpt: "Yer tutucu özet. Güncellemenin içeriği ve tarih bilgisi.",
    author: "yazar-uc",
    date: "2026-12-04",
    readMinutes: 2,
    image: { src: img("komador-haber-c"), alt: "Örnek haber görseli", focal: "50% 40%" },
  },
  {
    slug: "ornek-urun-incelemesi-03",
    category: "urun-incelemeleri",
    title: "Örnek ürün incelemesi: yüksek yenileme hızlı oyuncu monitörü",
    excerpt: "Yer tutucu özet. Panel performansı, kalibrasyon ve fiyat/performans değerlendirmesi.",
    author: "yazar-iki",
    date: "2026-12-03",
    readMinutes: 15,
    image: { src: img("komador-urun-c"), alt: "Örnek ürün görseli", focal: "50% 50%" },
    score: 88,
    meta: "Monitör",
  },
  {
    slug: "ornek-makale-03",
    category: "makaleler",
    title: "Örnek makale: bağımsız stüdyolar ve dağıtım modelleri",
    excerpt: "Yer tutucu özet. Sektör dinamiklerine dair kısa bir çerçeve.",
    author: "yazar-dort",
    date: "2026-12-02",
    readMinutes: 16,
    image: { src: img("komador-makale-c"), alt: "Örnek makale görseli", focal: "50% 25%" },
  },
  {
    slug: "ornek-oyun-incelemesi-04",
    category: "oyun-incelemeleri",
    title: "Örnek oyun incelemesi: atmosferik bir korku deneyimi",
    excerpt: "Yer tutucu özet. Oyunun gerilimi nasıl kurduğuna dair kısa giriş.",
    author: "yazar-bir",
    date: "2026-12-01",
    readMinutes: 12,
    image: { src: img("komador-oyun-d"), alt: "Örnek kapak görseli", focal: "50% 30%" },
    score: 86,
    meta: "PS5 · Xbox",
  },
  {
    slug: "ornek-haber-04",
    category: "haberler",
    title: "Örnek haber başlığı: bir etkinliğin tarihleri açıklandı",
    excerpt: "Yer tutucu özet. Etkinliğin yeri, zamanı ve programı hakkında kısa bilgi.",
    author: "yazar-uc",
    date: "2026-11-30",
    readMinutes: 3,
    image: { src: img("komador-haber-d"), alt: "Örnek haber görseli", focal: "50% 45%" },
  },
  {
    slug: "ornek-urun-incelemesi-04",
    category: "urun-incelemeleri",
    title: "Örnek ürün incelemesi: giriş seviyesi oyuncu faresi",
    excerpt: "Yer tutucu özet. Uygun fiyatlı segmentte neler sunduğu.",
    author: "yazar-iki",
    date: "2026-11-29",
    readMinutes: 7,
    image: { src: img("komador-urun-d"), alt: "Örnek ürün görseli", focal: "50% 50%" },
    score: 66,
    meta: "Fare",
  },
  {
    slug: "ornek-makale-04",
    category: "makaleler",
    title: "Örnek makale: arayüz tasarımında okunabilirlik",
    excerpt: "Yer tutucu özet. Oyun arayüzlerinde okunabilirliğin neden kritik olduğu.",
    author: "yazar-dort",
    date: "2026-11-28",
    readMinutes: 9,
    image: { src: img("komador-makale-d"), alt: "Örnek makale görseli", focal: "50% 35%" },
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const featuredPost = sortedPosts.find((p) => p.featured) ?? sortedPosts[0];
export const postsByCategory = (key: CategoryKey) => sortedPosts.filter((p) => p.category === key);
export const postsByAuthor = (slug: string) => sortedPosts.filter((p) => p.author === slug);
export const postMap = Object.fromEntries(posts.map((p) => [p.slug, p])) as Record<string, Post>;

export const placeholderBody = [
  "Bu paragraf yer tutucu metindir. Gerçek içerik eklendiğinde, yazının giriş bölümü burada okuru konuya hazırlayacak; bağlamı kuracak ve yazarın bakış açısını belirginleştirecek.",
  "İkinci yer tutucu paragraf. Tipografi ölçeğinin uzun metinde nasıl davrandığını görmek için yeterli uzunlukta tutulmuştur: satır uzunluğu yaklaşık 65–75 karakterle sınırlanır, satır aralığı rahat okuma için ayarlanmıştır.",
  "Üçüncü yer tutucu paragraf. Alt başlıklar, alıntılar ve görseller bu akışın içine yerleştirildiğinde grid'in metin sütunu sabit kalır; görseller ise gerektiğinde sütun dışına taşabilir.",
];

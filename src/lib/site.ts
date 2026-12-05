// Single source of truth for brand + site-wide config.
// Change `site.name` / `tagline` here and it propagates everywhere.

export const site = {
  name: "MAIA'S WORKS",
  founder: "Cihan Şenocak",
  // Trade name of the business that invoices this work. Footer display only.
  // The registered title, form, address and tax office live in one place —
  // `maiamari-studio/lib/legal.ts` (SELLER) — and the KVKK notice must read the
  // exact values from there rather than restating them here.
  legalName: "Maiamari",
  role: "Tasarım, kod ve kurgu",
  // The hero H1, one entry per masked line. The share image renders the same
  // three lines, so the headline cannot drift between the page and the card.
  headline: ["Web siteleri", "ve filmler", "üretirim."],
  // Hero one-liner. Bold but readable.
  tagline:
    "Siteyi tasarlar, yapay zeka araçlarıyla kurup yayına alırım. Videoda çekimi yönetir, kurgusunu yaparım. İkisi de işinizi doğru anlatsın diye.",
  // Positioning line used in meta + footer.
  positioning: "Web tasarımı · Video prodüksiyonu · Full-stack · Sosyal medya paketi",
  // Search-result title and snippet for the home page. Kept apart from
  // `description`, which is long-form copy shown on /hakkimda and in JSON-LD.
  seoTitle: "Web Tasarım ve Video Prodüksiyon, Ankara",
  seoDescription:
    "Ankara'da web sitesi tasarlayıp yayına alıyor, reels ve tanıtım filmi üretiyorum. Projenizi anlatın, ihtiyacınıza uygun çözümü birlikte planlayalım.",
  description:
    "MAIA'S WORKS, Cihan Şenocak'ın bağımsız tasarım ve geliştirme çalışması. Web tarafında landing page'den kurumsal siteye, katalog platformundan tarayıcı eklentisine kadar projeyi tasarlıyor, Claude ve ChatGPT gibi yapay zeka araçlarıyla sıfırdan kurup yayına alıyorum. Video tarafında sosyal medya paketlerini uçtan uca üretiyorum: çekim yönetimi, reels, tanıtım filmi ve yapay zeka destekli reklam kurgusu. Arkasında belgesel, kurumsal film ve HBO Max yapımı bir dizide geçen yıllar var. Her işi ihtiyaca göre planlarım.",
  // Public URL. maias.works went live 18.09.2026; the two vercel.app production
  // aliases 308 to it (see next.config.ts), so this stays the single canonical.
  url: "https://maias.works",
  locale: "tr_TR",
  // Google Workspace alias; info@maiamari.art ortak kutusuna düşer (18.09.2026).
  email: "cihan@maiamari.art",
  // Owner-provided 05.12.2026, published on contact, footer and /hakkimda.
  phone: { display: "+90 507 669 0555", e164: "+905076690555" },
  location: "Ankara · Remote",
  availability: "Yeni proje alımı açık",
  // Client-facing response-time promise — adjust to your real cadence.
  responseTime: "Mesajlara genelde 48 saat içinde dönüş yaparım.",
  socials: [
    { label: "Telefon", handle: "+90 507 669 0555", href: "tel:+905076690555" },
    { label: "WhatsApp", handle: "Mesaj yazın", href: "https://wa.me/905076690555" },
    // EAXEA is the founder's GitHub username, not the public brand.
    { label: "GitHub", handle: "EAXEA", href: "https://github.com/EAXEA" },
    {
      label: "Email",
      handle: "cihan@maiamari.art",
      href: "mailto:cihan@maiamari.art",
    },
  ],
  nav: [
    { label: "Hizmetler", href: "/hizmetler" },
    { label: "Hakkımda", href: "/hakkimda" },
    { label: "İşler", href: "/work" },
    { label: "İletişim", href: "/contact" },
  ],
} as const;

export type Site = typeof site;

export type Service = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  accent: string;
  /** live work that backs the claim — label + internal href */
  proof: { label: string; href: string };
  /** the service page that explains this offer in full */
  page: { label: string; href: string };
};

export const services: Service[] = [
  {
    id: "web-design",
    index: "01",
    title: "Web Tasarımı",
    tagline: "Premium, motion-first arayüzler",
    description:
      "Markanızın karakterini taşıyan, cesur ama okunaklı arayüzler. Tipografi, ritim ve hareketi tek bir sinematik dile çeviririm.",
    deliverables: [
      "Art direction & görsel dil",
      "Design system & token mimarisi",
      "Motion & etkileşim tasarımı",
      "Responsive prototip",
    ],
    accent: "var(--color-ember)",
    proof: { label: "Canlı örnek: Maiamari Studio", href: "/work/maiamari-studio" },
    page: { label: "Web tasarım hizmetini okuyun", href: "/hizmetler/web-tasarim" },
  },
  {
    id: "video-film",
    index: "02",
    title: "Video ve Kurgu",
    tagline: "Çekimden reels'e, belgeselden reklama",
    description:
      "Sosyal medya paketlerini uçtan uca üretiyorum: çekim planı, çekim yönetimi, reels, tanıtım filmi ve reklam. Arkasında belgesel ve kurumsal film kurgusunda geçen yıllar var. Kurguyu Adobe Premiere Pro'da yaparım, işi hızlandırdığı yerde yapay zeka araçlarını da kullanırım. 3D animasyon ve teknik overlay'leri Claude ile Blender üzerinde, yapay zeka destekli olarak hazırlarım.",
    deliverables: [
      "Sosyal medya paketi (reels · kısa film · reklam)",
      "Çekim planı ve çekim yönetimi",
      "Yapay zeka destekli reklam kurgusu",
      "Belgesel & kurumsal video kurgusu",
      "3D animasyon & motion overlay (Blender + Claude)",
    ],
    accent: "var(--color-ember-3)",
    proof: { label: "Son iş: Çankaya Yıldızlar", href: "/work/cankaya-yildizlar" },
    page: { label: "Video hizmetlerini okuyun", href: "/hizmetler" },
  },
  {
    id: "full-stack",
    index: "03",
    title: "Web Geliştirme",
    tagline: "Tasarımdan production'a uçtan uca",
    description:
      "Next.js, TypeScript ve modern altyapıyla hızlı, güvenli ve sürdürülebilir ürünler. Hazır tema ya da şablon değil; tasarımı yapay zeka araçlarıyla piksel hassasiyetinde, projenize özel yazılmış koda döker, deploy ve performansa kadar sahiplenirim.",
    deliverables: [
      "Sıfırdan özel (custom) kod, şablonsuz",
      "Next.js / TypeScript geliştirme",
      "API & veri entegrasyonu",
      "SEO, performans, erişilebilirlik",
      "Deploy & bakım",
    ],
    accent: "var(--color-norse)",
    proof: { label: "Canlı örnek: Fixgo", href: "/work/fixgo" },
    page: { label: "Web geliştirme hizmetini okuyun", href: "/hizmetler/web-tasarim" },
  },
  {
    id: "hizli-mvp",
    index: "04",
    title: "Hızlı Prototip",
    tagline: "Fikirden çalışan ürüne, günler içinde",
    description:
      "Fikirden çalışan ürüne en kısa yoldan. Yapay zeka destekli iş akışlarıyla prototip, MVP ve deneysel arayüzleri günler içinde yayına alırım. Hepsi şablon değil, gerçek custom code; kalite ve kontrolü kaybetmeden.",
    deliverables: [
      "Hızlı prototip & MVP",
      "Yapay zeka destekli iş akışı",
      "Deneysel UI / WebGL denemeleri",
      "İteratif ürün geliştirme",
    ],
    accent: "var(--color-norse-3)",
    proof: { label: "Ürün çalışması: Bass Assistant", href: "/work/bass-assistant" },
    page: { label: "Web geliştirme hizmetini okuyun", href: "/hizmetler/web-tasarim" },
  },
];

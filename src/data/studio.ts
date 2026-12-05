/** Studio page content. */

/** What I work with, grouped the way a client asks about it. The flat list
 *  below feeds the Person JSON-LD. */
export const capabilityGroups: { label: string; items: string[] }[] = [
  {
    label: "Web",
    items: ["Art Direction", "Design Systems", "Next.js / TypeScript", "Motion / GSAP", "WebGL / R3F", "Performans & SEO", "Erişilebilirlik"],
  },
  {
    label: "Video",
    items: ["Video Prodüksiyon", "Çekim Yönetimi", "Kurgu & Montaj", "Belgesel Kurgusu", "Sosyal Medya Paketi"],
  },
  {
    label: "Yapay zeka",
    items: ["3D Animasyon / Blender + Claude", "Yapay Zeka Destekli Üretim"],
  },
];

export const capabilities = capabilityGroups.flatMap((g) => g.items);

export type Credit = {
  title: string;
  titleLang?: "en";
  tag: string;
  year: string;
  note: string;
  /** public link that verifies the credit (watch page / trailer) */
  href?: string;
};

/** Screen/production history — proof for the Video & Film service. */
export const productionCredits: Credit[] = [
  {
    title: "Çankaya Yıldızlar",
    tag: "Sosyal medya paketi · Çekim yönetimi ve kurgu",
    year: "2026",
    note: "Çocuk etkinlik ve oyun evi için reels serisi, kısa film ve reklam videolarından oluşan paketi uçtan uca ürettik. Çekimi ben yönettim, kamerada ekibe katılan bir operatör vardı. Reklamlar yapay zeka ile kurgulandı.",
  },
  {
    title: "DİKİZ",
    tag: "Kısa film · Uygulayıcı yapımcı",
    year: "2026",
    note: "Baran İsmail Ulaş'ın 19 sahnelik psikolojik dram kısa filminde prodüksiyonu yürüttüm: çekim takvimi, lokasyon keşfi, oyuncu koordinasyonu, izinler ve set güvenliği. Çekim 27-28 Temmuz 2026'da iki günde yapıldı.",
  },
  {
    title: "Ankara Montessori Akademi",
    tag: "Tanıtım filmi, reels ve shorts · Kurgu ve montaj",
    year: "2024",
    note: "Ancyra Production'ın yapımında anaokulunun tanıtım filmi, reels ve shorts işlerinin kurgu ve montajını yaptım. Çekim ekipten başka birine aitti.",
    href: "https://www.instagram.com/reel/C7LpizTIM2M/",
  },
  {
    title: "Oyun",
    tag: "Belgesel dizi · HBO Max",
    year: "2022",
    note: "Video oyunlarının gelişimini konu alan belgesel dizide ikinci kamera ve insert görüntülerinde yer aldım.",
    href: "https://youtu.be/XOHLhHddhSE",
  },
  {
    title: "Duvarların Ardında",
    tag: "Belgesel · Kurgu asistanı",
    year: "2022",
    note: "Ankara'daki diplomatik misyonların kuruluş tarihine odaklanan belgeselde kurgu asistanı olarak görev aldım; kurgunun bir bölümü ve ses efektleri bendeydi. Film, sahneden.net tarafından 27 Kasım 2023'te haber konusu yapıldı.",
    href: "https://www.youtube.com/watch?v=6IHz2gKnA7U",
  },
  {
    title: "İki Teker Özgürlük",
    tag: "Belgesel · Kurgu & montaj",
    year: "2022",
    note: "Radyo Televizyon Sinema bitirme projesi olarak çekilen bisiklet belgeseli; üç kişilik ekipte kurgu ve montajı üstlendim.",
    href: "https://www.youtube.com/watch?v=Ue3SB1CwMcQ",
  },
  {
    title: "European Union in Turkey",
    titleLang: "en",
    tag: "Kurumsal video",
    year: "2021",
    note: "Suriyeli çocukların eğitimi temalı kurumsal videoda kurgu, montaj ve çok dilli içerik süreçlerinde görev aldım.",
    href: "https://fb.watch/7GEahUMqLo",
  },
];

export type Principle = { t: string; d: string };

export const principles: Principle[] = [
  {
    t: "Sahne, sayfa değil",
    d: "Her proje bir deneyim olarak kurgulanır. Akış, ritim ve geçişler tek bir dile bağlanır.",
  },
  {
    t: "Cesur ama okunaklı",
    d: "Gösteri hiçbir zaman içeriğin önüne geçmez. Hareket anlamı güçlendirir, dağıtmaz.",
  },
  {
    t: "Hız bir özelliktir",
    d: "Görsel iddia ile performans birlikte gelir. Mobilde de hızlı, hafif ve sağlam.",
  },
  {
    t: "Özel kod, ihtiyaca göre",
    d: "Siteyi size özel yazılan kodla kurarım. Bütçe ve ihtiyaç daha basit bir çözümü gerektiriyorsa onu öneririm.",
  },
];

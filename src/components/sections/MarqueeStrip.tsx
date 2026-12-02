import Marquee from "@/components/motion/Marquee";

const items = [
  "Web Tasarım",
  "Video Prodüksiyon",
  "Full-Stack",
  "Kurgu & Montaj",
  "Next.js",
  "Reels & Shorts",
  "Yapay Zeka Destekli",
  "Çekim Yönetimi",
  "Hareketli Grafik",
  "Tanıtım Filmi",
  "SEO",
  "Blender",
];

export default function MarqueeStrip() {
  return (
    <section className="border-y border-line bg-bg-2 py-6 md:py-8">
      <Marquee items={items} duration={32} />
    </section>
  );
}

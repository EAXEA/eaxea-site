import Marquee from "@/components/motion/Marquee";

const items = [
  "Web Design",
  "Video Prodüksiyon",
  "Full-Stack",
  "Kurgu & Montaj",
  "Next.js",
  "Reels & Shorts",
  "Yapay Zeka Destekli",
  "Çekim Yönetimi",
  "Motion",
  "Tanıtım Filmi",
  "SEO",
  "Blender",
];

export default function MarqueeStrip() {
  return (
    <section className="border-y border-line bg-bg-2 py-8 md:py-12">
      <Marquee items={items} duration={32} />
    </section>
  );
}

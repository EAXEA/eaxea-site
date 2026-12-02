"use client";

import { useRef } from "react";
import type { ElementType } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** "en" for brand names: lang="tr" would uppercase Fixgo to FİXGO */
  lang?: string;
};

/**
 * Word-by-word masked reveal for display headings. Each word sits in an
 * overflow-hidden line so it rises into view. Degrades to plain text.
 * The mask is padded past the tight line box, or it cuts the dots off İ Ö Ü
 * and the cedilla off Ş Ç; equal negative margins keep the layout unchanged.
 */
export default function AnimatedHeading({
  text,
  as,
  className,
  delay = 0,
  lang,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag: any = as ?? "h2";
  const words = text.split(" ");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      gsap.from(el.querySelectorAll<HTMLElement>("[data-word]"), {
        yPercent: 150,
        duration: 1.05,
        delay,
        ease: "power4.out",
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} lang={lang} className={cn("display", className)}>
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom -mb-[0.16em] -mt-[0.24em] pb-[0.16em] pt-[0.24em]"
        >
          <span data-word className="inline-block">
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

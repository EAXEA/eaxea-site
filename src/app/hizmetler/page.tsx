import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { servicePages } from "@/data/servicePages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceFigure from "@/components/services/ServiceFigure";

export const metadata: Metadata = pageMetadata(
  "Web Tasarım ve Video Hizmetleri",
  "Ankara'da web tasarım, sosyal medya video paketi ve video kurgu. Hangi durumda hangisinin size uyduğunu görün, projenizi anlatın.",
  "/hizmetler",
);

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Ana sayfa", path: "/" }, { name: "Hizmetler", path: "/hizmetler" }]} />
      <header className="mx-auto max-w-[1400px] px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
        <h1 className="display max-w-5xl text-[clamp(2.4rem,7vw,6rem)]">Site kurar, video üretirim.</h1>
      </header>

      <div className="mx-auto flex max-w-[1400px] flex-col gap-24 px-5 pb-28 md:gap-36 md:px-8 md:pb-40">
        {servicePages.map((service, i) => (
          <section key={service.slug} className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <ServiceFigure kind={service.figure} />
            </div>
            <div>
              <h2 className="display text-4xl md:text-6xl">{service.title}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/90 md:text-xl">{service.pitch}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">{service.when} doğru hizmet bu.</p>
              <Link
                href={`/hizmetler/${service.slug}`}
                className="mt-6 inline-flex min-h-11 items-center text-lg text-ember underline decoration-1 underline-offset-8 transition-colors hover:text-ember-3"
              >
                {service.name} sürecini ve kapsamını okuyun
              </Link>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

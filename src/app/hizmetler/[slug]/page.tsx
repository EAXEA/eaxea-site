import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { getServicePage, servicePages } from "@/data/servicePages";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLdScript from "@/components/seo/JsonLdScript";
import ServiceFigure from "@/components/services/ServiceFigure";
import StepTimeline from "@/components/services/StepTimeline";
import Button from "@/components/ui/Button";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) return {};
  return pageMetadata(service.seoTitle, service.seoDescription, `/hizmetler/${slug}`);
}

const h2 = "display text-3xl md:text-4xl";

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();
  const path = `/hizmetler/${slug}`;
  const others = servicePages.filter((s) => s.slug !== slug);

  return (
    <article>
      <BreadcrumbJsonLd
        trail={[
          { name: "Ana sayfa", path: "/" },
          { name: "Hizmetler", path: "/hizmetler" },
          { name: service.name, path },
        ]}
      />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.seoDescription,
          url: new URL(path, site.url).href,
          areaServed: "TR",
          provider: { "@type": "ProfessionalService", "@id": `${site.url}/#business`, name: site.name },
        }}
      />

      <header className="mx-auto max-w-[1400px] px-5 pb-12 pt-32 md:px-8 md:pb-16 md:pt-40">
        <Link href="/hizmetler" className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-fg">
          Tüm hizmetler
        </Link>
        <div className="mt-4 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="display text-[clamp(2.4rem,6vw,5rem)]">{service.title}</h1>
            <p className="mb-8 mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{service.intro}</p>
            <Button href="/contact" arrow={false}>Projenizi anlatın</Button>
          </div>
          <ServiceFigure kind={service.figure} />
        </div>
      </header>

      <section className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-20 pt-8 md:grid-cols-12 md:px-8 md:pb-28 md:pt-12">
        <h2 className={`${h2} md:col-span-4`}>Hangi durumda uygun</h2>
        <div className="flex flex-col gap-10 md:col-span-7 md:col-start-6">
          {service.fits.map((f) => (
            <div key={f.title}>
              <h3 className="font-display text-xl font-semibold text-fg md:text-2xl">{f.title}</h3>
              <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-bg-2">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <h2 className={`${h2} md:col-span-4`}>Ne teslim ederim</h2>
          <dl className="md:col-span-7 md:col-start-6">
            {service.deliverables.map((d) => (
              <div key={d.title} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-medium text-fg">{d.title}</dt>
                <dd className="leading-relaxed text-muted">{d.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <h2 className={h2}>Nasıl ilerleriz</h2>
        <div className="mt-10">
          <StepTimeline steps={service.steps} />
        </div>
      </section>

      <section className="bg-bg-2">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <h2 className={`${h2} md:col-span-4`}>Sık sorulanlar</h2>
          <div className="md:col-span-7 md:col-start-6">
            {service.faq.map((f) => (
              <details key={f.q} className="group border-t border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-xl text-ember transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="max-w-[65ch] pb-6 leading-relaxed text-muted">
                  <p>{f.a}</p>
                  {f.link && (
                    <Link href={f.link.href} className="mt-3 inline-flex min-h-11 items-center text-ember underline underline-offset-4">
                      {f.link.label}
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-[1400px] px-5 pt-16 leading-loose text-muted md:px-8">
        Bu alandaki işlerimden örnekler:{" "}
        {service.examples.map((e, i) => (
          <span key={e.href}>
            {i > 0 && ", "}
            <Link href={e.href} className="inline-flex min-h-11 items-center text-fg underline decoration-line-strong underline-offset-4 hover:text-ember">{e.label}</Link>
          </span>
        ))}
      </p>

      <nav aria-label="Diğer hizmetler" className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 pb-16 pt-10 md:flex-row md:gap-12 md:px-8">
        {others.map((s) => (
          <Link key={s.slug} href={`/hizmetler/${s.slug}`} className="inline-flex min-h-11 items-center font-display text-xl font-semibold text-fg transition-colors hover:text-ember md:text-2xl">
            {s.title}
          </Link>
        ))}
      </nav>
    </article>
  );
}

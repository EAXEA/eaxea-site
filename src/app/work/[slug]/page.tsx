import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work, getCaseStudy, adjacentWork, categoryLang } from "@/data/work";
import { pageMetadata } from "@/lib/metadata";
import { getServicePage } from "@/data/servicePages";
import Reveal from "@/components/motion/Reveal";
import AnimatedHeading from "@/components/motion/AnimatedHeading";
import Button from "@/components/ui/Button";
import CaseCover from "@/components/work/CaseCover";
import PhaseBadge from "@/components/work/PhaseBadge";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const meta = pageMetadata(
    study.seoTitle ?? study.title,
    study.seoDescription ?? study.summary,
    `/work/${slug}`,
    `/work/${slug}/opengraph-image`,
  );
  // Unlisted cases stay reachable for anyone holding the link, but they are
  // kept out of search results because the showcase no longer offers them.
  return study.listed === false
    ? { ...meta, robots: { index: false, follow: false } }
    : meta;
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const { next } = adjacentWork(slug);
  const service = study.service ? getServicePage(study.service) : undefined;

  return (
    <article style={{ ["--accent" as string]: study.accent }}>
      <BreadcrumbJsonLd
        trail={[
          { name: "Ana sayfa", path: "/" },
          { name: "İşler", path: "/work" },
          { name: study.title, path: `/work/${slug}` },
        ]}
      />
      {/* Hero */}
      <header className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60vh] opacity-30 blur-[100px]"
          style={{
            background: `radial-gradient(60% 60% at 50% 0%, ${study.accent}, transparent 70%)`,
          }}
        />
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Link
            href="/work"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <span aria-hidden>←</span> Tüm işler
          </Link>

          <div className="mb-8 flex flex-wrap items-center gap-3 md:mb-12">
            <p className="eyebrow" lang={categoryLang(study.category)}>{study.category}</p>
            <span
              className="rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest"
              style={{
                borderColor: study.accent,
                color: study.accent,
              }}
            >
              {study.status}
            </span>
            <PhaseBadge phase={study.phase} />
          </div>
          <AnimatedHeading
            as="h1"
            text={study.title}
            lang={study.titleLang}
            className="text-[clamp(3rem,12vw,10rem)] uppercase"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {study.intro}
            </p>
          </Reveal>

          {study.url && (
            <Reveal delay={0.2} className="mt-10">
              <Button href={study.url} external>
                {study.urlLabel ?? "Siteyi ziyaret et"}
              </Button>
            </Reveal>
          )}
        </div>
      </header>

      {/* Cover — real product capture floating on the branded gradient band
          when media exists; plain gradient otherwise. */}
      <section className="mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal className="overflow-hidden rounded-2xl border border-line">
          <CaseCover study={study} />
        </Reveal>
      </section>

      {/* Meta grid */}
      <section className="mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal
          stagger
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4"
        >
          <Meta label="Müşteri" value={study.client} />
          <Meta label="Yıl" value={study.year} />
          <Meta label="Rol" value={study.role.join(", ")} />
          <Meta label="Stack" value={study.stack.join(" · ")} />
        </Reveal>
      </section>

      {/* Metrics — only when the work has real numbers to show */}
      {study.metrics.length > 0 && (
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <Reveal stagger className="grid grid-cols-3 gap-6">
          {study.metrics.map((m) => (
            <div
              key={m.label}
              data-reveal-item
              className="flex flex-col gap-2 border-t border-line pt-5"
            >
              <span
                className="display text-[clamp(2rem,6vw,4rem)]"
                style={{ color: study.accent }}
              >
                {m.value}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {m.label}
              </span>
            </div>
          ))}
        </Reveal>
      </section>
      )}

      {/* Body: challenge / approach / outcome. Without a metrics strip the
          meta grid would sit flush on this section, so it brings its own gap. */}
      <section
        className={`mx-auto grid max-w-[1400px] gap-16 px-5 pb-28 md:grid-cols-12 md:px-8 ${
          study.metrics.length > 0 ? "" : "pt-20 md:pt-28"
        }`}
      >
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow mb-5">Problem</p>
            <h2 className="display text-3xl uppercase">Zorluk</h2>
            <p className="mt-5 leading-relaxed text-muted">{study.challenge}</p>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:border-l md:border-line md:pl-16">
          <Reveal>
            <p className="eyebrow mb-5">Çözüm</p>
            <h2 className="display text-3xl uppercase">Yaklaşım</h2>
          </Reveal>
          <Reveal stagger className="mt-8 flex flex-col">
            {study.approach.map((a, i) => (
              <div
                key={i}
                data-reveal-item
                className="flex gap-5 border-t border-line py-5"
              >
                <span className="font-mono text-sm text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-fg/90">{a}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-12">
            <p className="eyebrow mb-5">Sonuç</p>
            <ul className="flex flex-col gap-3">
              {study.outcome.map((o) => (
                <li key={o} className="flex items-start gap-3 text-fg/90">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full"
                    style={{ background: study.accent }}
                  />
                  {o}
                </li>
              ))}
            </ul>
          </Reveal>

          {service && (
            <Reveal className="mt-12 border-t border-line pt-6">
              <p className="eyebrow mb-3">Hizmet</p>
              <Link
                href={`/hizmetler/${service.slug}`}
                // Inline, not flex: the sentence wraps on phones and a flex
                // arrow would be stranded at the right edge. The no-break
                // space keeps the arrow on the last word's line.
                className="inline-block min-h-11 py-2.5 text-fg transition-colors hover:text-ember"
              >
                Bu iş bir {service.name.toLocaleLowerCase("tr")} örneği. Hizmeti okuyun{" "}<span aria-hidden>→</span>
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* Next project */}
      <section className="border-t border-line">
        <Link
          href={`/work/${next.slug}`}
          className="group mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-16 md:px-8 md:py-24"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Sıradaki proje
          </span>
          <span lang={next.titleLang} className="display text-[clamp(2.5rem,8vw,6rem)] uppercase text-fg transition-colors group-hover:text-ember">
            {next.title}
          </span>
        </Link>
      </section>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div data-reveal-item className="bg-surface p-6 md:p-7">
      <p className="font-mono text-xs uppercase tracking-widest text-faint">
        {label}
      </p>
      <p className="mt-2 text-fg/90">{value}</p>
    </div>
  );
}

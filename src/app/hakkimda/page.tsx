import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import PageHeader from "@/components/ui/PageHeader";
import PersonJsonLd from "@/components/seo/PersonJsonLd";
import Reveal from "@/components/motion/Reveal";
import { capabilityGroups, principles, productionCredits } from "@/data/studio";

export const metadata: Metadata = pageMetadata(
  `Hakkımda: ${site.founder}`,
  `Ben ${site.founder}. Web sitelerini tasarlayıp yapay zeka araçlarıyla kuruyor, videoda çekimi yönetip kurgu yapıyorum. Nasıl çalıştığım ve sürecim.`,
  "/hakkimda",
);

// One page, one voice: the bio says who and how, the sheet beside it lists
// the tools, the credits prove the video side. Services and process live on
// /hizmetler and the home page, so they are not repeated here.
export default function HakkimdaPage() {
  return (
    <>
      <PersonJsonLd />
      <PageHeader eyebrow="Hakkımda" title="Nasıl çalışıyorum" />

      <section className="mx-auto grid max-w-[1400px] gap-14 px-5 pb-24 md:grid-cols-12 md:gap-10 md:px-8 md:pb-32">
        <Reveal className="md:col-span-7">
          <p className="max-w-[34ch] text-2xl leading-snug text-fg md:text-[1.75rem]">
            Ben {site.founder}. Tasarım, kod ve kurgunun kesiştiği yerde çalışıyorum.
          </p>
          <div className="mt-8 flex max-w-[60ch] flex-col gap-5 text-lg leading-[1.7] text-fg/75">
            <p>
              {site.name} tek kişilik bağımsız bir stüdyo. Web işi eşe dosta,
              çevremdeki küçük işletmelere site kurmakla başladı. Tasarımı ben
              yapıyorum, kodu Claude ve ChatGPT ile birlikte yazıp yayına
              alıyorum, teslimi ben yapıyorum.
            </p>
            <p>
              Video işinde kurgu masası bende; çekim gereken işte birlikte
              çalıştığım ekibi kurar, çekimi yönetirim. Kod tarafında iş büyürse
              projeye uygun bir ekip kurarım. Muhatabınız baştan sona ben olurum.
            </p>
          </div>
        </Reveal>

        <Reveal className="md:col-span-5 md:col-start-8" delay={0.1}>
          <dl className="border-t border-line-strong text-sm">
            <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4">
              <dt className="text-faint">Konum</dt>
              <dd className="text-fg/90">{site.location.replace(" · ", ", ")}</dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4">
              <dt className="text-faint">Telefon</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1 text-fg/90">
                <a href={`tel:${site.phone.e164}`} className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-ember hover:decoration-ember">
                  {site.phone.display}
                </a>
                <a href={`https://wa.me/${site.phone.e164.slice(1)}`} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-ember hover:decoration-ember">
                  WhatsApp<span className="sr-only"> (yeni sekmede açılır)</span>
                </a>
              </dd>
            </div>
            {capabilityGroups.map((g) => (
              <div key={g.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4">
                <dt className="text-faint">{g.label}</dt>
                <dd className="leading-relaxed text-fg/90">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-12 md:gap-10 md:px-8 md:py-28">
          <h2 className="display text-[clamp(2rem,4.5vw,3.25rem)] uppercase md:col-span-4">İlkeler</h2>
          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 md:col-span-8">
            {principles.map((p) => (
              <div key={p.t}>
                <dt className="text-lg font-semibold text-fg">{p.t}</dt>
                <dd className="mt-2 max-w-[44ch] leading-relaxed text-muted">{p.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="ekran-gecmisi"
        className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-20 md:px-8 md:py-28"
      >
        <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
          <h2 className="display text-[clamp(2rem,4.5vw,3.25rem)] uppercase md:col-span-6">Ekran geçmişi</h2>
          <p className="max-w-[48ch] text-muted md:col-span-5 md:col-start-8">
            {"Kurgu masası işin yarısı. Sosyal medya paketinden HBO Max yapımına, belgeselden teknik animasyona seçili prodüksiyon işleri."}
          </p>
        </div>

        <ol className="flex flex-col border-t border-line-strong">
          {productionCredits.map((c) => (
            <li
              key={c.title}
              className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-12 md:items-baseline"
            >
              <span className="font-mono text-sm tabular-nums text-ember md:col-span-1">
                {c.year}
              </span>
              <div className="md:col-span-4">
                <h3 lang={c.titleLang} className="text-lg font-semibold text-fg md:text-xl">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-faint">{c.tag}</p>
              </div>
              <p className="max-w-[60ch] leading-relaxed text-muted md:col-span-6">
                {c.note}
              </p>
              <span className="md:col-span-1 md:text-right">
                {c.href && (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-sm text-fg/80 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                  >
                    İzle<span className="sr-only"> ({c.title}, yeni sekmede açılır)</span>
                  </a>
                )}
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-14 max-w-[52ch] text-lg leading-relaxed text-fg/80">
          Ne yaptığımı ve bir işin nasıl ilerlediğini hizmet sayfalarında
          anlatıyorum.{" "}
          <Link href="/hizmetler" className="text-fg underline decoration-ember underline-offset-4 transition-colors hover:text-ember">
            Hizmetlere bakın
          </Link>
        </p>
      </section>
    </>
  );
}

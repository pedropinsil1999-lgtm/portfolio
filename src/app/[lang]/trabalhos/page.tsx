import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CtaSection from "@/components/CtaSection";
import ArtGallery from "@/components/work/ArtGallery";
import ProofStack from "@/components/work/ProofStack";
import Halftone from "@/components/backgrounds/Halftone";
import AmbientLight from "@/components/backgrounds/AmbientLight";
import FilmGrain from "@/components/backgrounds/FilmGrain";
import SectionBackdrop from "@/components/backgrounds/SectionBackdrop";
import VideoShowcase from "@/components/work/VideoShowcase";
import { ambientes, arts, videos } from "@/content/work";
import FeaturedCase from "@/components/work/FeaturedCase";
import { hasLocale } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/trabalhos">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/trabalhos", {
    title: getDictionary(lang).pages.work.title,
    description:
      lang === "pt"
        ? "Trabalhos de Pedro Henrique: direção visual, motion e ambientação corporativa, das peças no feed aos painéis na usina."
        : "Work by Pedro Henrique: visual direction, motion and environmental graphics, from feed posts to panels on the plant floor.",
  });
}

/** The section is named by its heading; the line under it says what it is about. */
function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <h2 className="max-w-[16ch] font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.02] text-fg">{label}</h2>
      <p className="mt-4 max-w-md text-lg leading-snug text-fg/70 md:text-2xl">{title}</p>
    </div>
  );
}

export default async function Trabalhos({ params }: PageProps<"/[lang]/trabalhos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <PageHero page="work" background={<Halftone />}>
        <ProofStack items={arts} />
      </PageHero>

      {/* The case studies: full projects told from idea to delivery. */}
      <FeaturedCase
        lang={lang}
        id="cases"
        heading={{ label: t.work.casesLabel, title: t.work.casesTitle }}
        className="px-6 pt-20 md:px-12 md:pt-28"
      />

      {/* Each section gets a quiet background of its own; SectionBackdrop fades
          it out at the edges so they hand over cleanly. */}
      <section id="direcao-visual" data-theme="preto" className="relative isolate scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
        <SectionBackdrop>
          <AmbientLight anchor={{ x: 0.78, y: 0.12 }} pull={0.8} size="90vmax" />
        </SectionBackdrop>
        <SectionHead label={t.work.artsLabel} title={t.work.artsTitle} />
        <ArtGallery items={arts} />
        <div id="ambientacoes" className="mt-24 scroll-mt-24 md:mt-32">
          <SectionHead label={t.work.placesLabel} title={t.work.placesTitle} />
          <ArtGallery items={ambientes} />
        </div>
      </section>

      <section id="motion" data-theme="preto" className="relative isolate scroll-mt-24 px-6 py-20 md:px-12 md:py-28">
        <SectionBackdrop>
          <FilmGrain />
        </SectionBackdrop>
        <SectionHead label={t.work.videosLabel} title={t.work.videosTitle} />
        <VideoShowcase items={videos} />
      </section>

      <CtaSection lang={lang} t={t} />
    </>
  );
}

import { notFound } from "next/navigation";
import HomeHero from "@/components/HomeHero";
import CvDownload from "@/components/CvDownload";
import ScrollText from "@/components/ScrollText";
import StackCards from "@/components/StackCards";
import CtaSection from "@/components/CtaSection";
import FeaturedCase from "@/components/work/FeaturedCase";
import type { StackCard } from "@/components/StackCards";
import { arts, sites } from "@/content/work";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_URL } from "@/lib/seo";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  // Each service card previews the related work and links to it on /trabalhos.
  const work = (anchor: string) => ({ href: `/${lang}/trabalhos#${anchor}`, label: t.services.cta });
  const art = (...slugs: string[]) => slugs.map((s) => arts.find((a) => a.slug === s)!.src);
  const extras: Pick<StackCard, "preview" | "link">[] = [
    { preview: { kind: "art", images: art("adolfz", "adocao", "bic") }, link: work("direcao-visual") },
    // A few seconds of the B3X motion piece, silent and looping.
    {
      preview: { kind: "video", src: "/work/b3x-loop.mp4", poster: "/work/b3x-motion-poster.jpg", label: "B3X" },
      link: work("audiovisual"),
    },
    { preview: { kind: "site", images: sites.map((s) => s.image) }, link: work("sites") },
    // Me at the plant in front, two pieces in place on either side.
    {
      preview: {
        kind: "art",
        images: [
          "/work/ambientacao-aniversario.webp",
          "/work/usina-pedro-graded.webp",
          "/work/ambientacao-acidente-zero.webp",
        ],
        positions: ["50% 42%", "50% 26%", "50% 52%"],
      },
      link: work("ambientacoes"),
    },
  ];

  // Who this site is about, for search engines.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pedro Henrique Pinheiro Silva",
    alternateName: "Pedro Henrique",
    jobTitle: lang === "pt" ? "Designer de Comunicação" : "Communication Designer",
    url: `${SITE_URL}/${lang}`,
    image: `${SITE_URL}/hero/pedro-natural.webp`,
    address: { "@type": "PostalAddress", addressLocality: "Resende", addressRegion: "RJ", addressCountry: "BR" },
    sameAs: ["https://www.linkedin.com/in/pedro-henrique-pinheiro-silva-809787382/"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <HomeHero />

      <CvDownload />

      {/* The strongest proof right after the hero: a full project, from idea to launch. */}
      <FeaturedCase lang={lang} className="px-4 pt-16 md:px-12 md:pt-24" />

      <section data-theme="preto" className="px-6 py-24 md:px-12 md:py-36">
        <p className="mb-10 label text-[0.95rem] text-fg/50">{t.statement.label}</p>
        <ScrollText
          text={t.statement.text}
          highlight={t.statement.highlight}
          className="max-w-[22ch] font-display text-[clamp(1.75rem,4.6vw,4.25rem)] leading-[1.08] text-fg"
        />
      </section>

      <section data-theme="preto" className="px-4 pb-12 md:px-12 md:pb-16">
        <h2 className="mb-10 px-2 label text-[0.95rem] font-normal text-fg/60 md:px-0">{t.services.label}</h2>
        <StackCards cards={t.services.cards.map((card, i) => ({ ...card, tone: "grafite", ...extras[i] }))} />
      </section>

      <CtaSection lang={lang} t={t} />
    </>
  );
}

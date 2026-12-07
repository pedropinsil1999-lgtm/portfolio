import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Timeline from "@/components/about/Timeline";
import AboutIntro from "@/components/about/AboutIntro";
import CtaSection from "@/components/CtaSection";
import { notFound } from "next/navigation";
import AmbientLight from "@/components/backgrounds/AmbientLight";
import { hasLocale } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/sobre">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/sobre", {
    title: getDictionary(lang).pages.about.title,
    description:
      lang === "pt"
        ? "Quem é Pedro Henrique, designer em Resende, RJ, aberto a trabalho remoto: trajetória, como trabalha e disponibilidade."
        : "Who Pedro Henrique is, a designer in Resende, Brazil, open to remote work: background, process and availability.",
  });
}

export default async function Sobre({ params }: PageProps<"/[lang]/sobre">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <>
      <PageHero page="about" background={<AmbientLight />}>
        <Timeline />
      </PageHero>
      <AboutIntro />
      <CtaSection lang={lang} t={getDictionary(lang)} />
    </>
  );
}

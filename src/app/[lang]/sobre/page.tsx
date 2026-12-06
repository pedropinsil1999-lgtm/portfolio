import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Timeline from "@/components/about/Timeline";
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
        ? "A trajetória de Pedro Henrique, designer de comunicação em Resende, RJ."
        : "The path of Pedro Henrique, communication designer in Resende, Brazil.",
  });
}

export default function Sobre() {
  return (
    <PageHero page="about" background={<AmbientLight />}>
      <Timeline />
    </PageHero>
  );
}

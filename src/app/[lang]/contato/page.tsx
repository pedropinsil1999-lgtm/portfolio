import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactLinks from "@/components/contact/ContactLinks";
import Flashlight from "@/components/backgrounds/Flashlight";
import { hasLocale } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contato">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/contato", {
    title: getDictionary(lang).pages.contact.title,
    description:
      lang === "pt"
        ? "Fale com Pedro Henrique por WhatsApp, LinkedIn ou e-mail, ou baixe o currículo em PDF."
        : "Reach Pedro Henrique on WhatsApp, LinkedIn or email, or download his résumé as a PDF.",
  });
}

export default function Contato() {
  return (
    <PageHero page="contact" background={<Flashlight />}>
      <ContactLinks />
    </PageHero>
  );
}

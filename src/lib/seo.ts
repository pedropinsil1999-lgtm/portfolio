import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";

/** Where the site lives. Links in shares, the sitemap and canonicals use it. */
export const SITE_URL = "https://phdirecaovisual.vercel.app";

/** The same page in both languages share a path after the language prefix. */
export const PATHS = ["", "/trabalhos", "/trabalhos/papo-dom", "/trabalhos/ambientacao", "/sobre", "/contato"] as const;

/**
 * Metadata for one page: its own description, a canonical link, the matching
 * page in the other language (plus x-default), and how it reads when shared.
 */
export function pageMeta(
  lang: Locale,
  path: (typeof PATHS)[number],
  { title, description }: { title?: string; description: string },
): Metadata {
  const url = `/${lang}${path}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: { "pt-BR": `/pt${path}`, en: `/en${path}`, "x-default": `/pt${path}` },
    },
    openGraph: {
      type: path === "" ? "profile" : "website",
      url,
      siteName: "Pedro Henrique",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      ...(title ? { title } : {}),
      description,
    },
    twitter: { card: "summary_large_image" },
  };
}

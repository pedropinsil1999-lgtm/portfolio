import type { MetadataRoute } from "next";
import { PATHS, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${SITE_URL}/pt${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/trabalhos" ? 0.9 : 0.7,
    alternates: { languages: { "pt-BR": `${SITE_URL}/pt${path}`, en: `${SITE_URL}/en${path}` } },
  }));
}

import type { MetadataRoute } from "next";
import { locales } from "~/lib/i18n";
import { professionalProjectSlugs } from "~/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return locales.flatMap((locale) => [
    { url: `${siteUrl}/${locale}`, changeFrequency: "monthly" as const },
    ...professionalProjectSlugs.map((slug) => ({
      url: `${siteUrl}/${locale}/projects/${slug}`,
      changeFrequency: "monthly" as const,
    })),
  ]);
}

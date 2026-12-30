import type { MetadataRoute } from "next";
import { allProjects } from "~/content/projects";
import { locales } from "~/lib/i18n";
import { siteUrl } from "~/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    { url: `${siteUrl}/${locale}` },
    ...allProjects.map(({ slug }) => ({
      url: `${siteUrl}/${locale}/projects/${slug}`,
    })),
  ]);
}

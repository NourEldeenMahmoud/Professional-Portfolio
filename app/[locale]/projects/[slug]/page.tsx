import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectExperience } from "@/components/projects/project-experience";
import { isLocale } from "~/lib/i18n";
import {
  getProfessionalProject,
  professionalProjects,
  professionalProjectSlugs,
} from "~/lib/projects";

export function generateStaticParams() {
  return professionalProjectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProfessionalProject(slug);
  if (!project || !isLocale(locale)) return {};
  return {
    title: project.title,
    description: project.summary[locale],
    alternates: {
      canonical: `/${locale}/projects/${project.slug}`,
      languages: {
        en: `/en/projects/${project.slug}`,
        ar: `/ar/projects/${project.slug}`,
      },
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProfessionalProject(slug);
  if (!project || !isLocale(locale)) notFound();

  const backLabel =
    locale === "ar" ? "العودة إلى الأعمال" : "Back to portfolio";
  const returnLabel =
    locale === "ar" ? "العودة إلى كل الأعمال" : "View all work";

  return (
    <ProjectExperience
      locale={locale}
      project={project}
      projectCollection={professionalProjects}
      backHref={`/${locale}#work`}
      backLabel={backLabel}
      returnLabel={returnLabel}
      showCaseStudies={false}
    />
  );
}

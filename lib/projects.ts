import { projects, type Project, type ProjectSlug } from "@/content/portfolio";

export const professionalProjectSlugs = [
  "buildsense",
  "cinemaverse",
  "bookify",
  "frontend-mini-projects",
  "blood-bank-desktop",
  "dvld",
  "blood-bank-mobile",
] as const satisfies readonly ProjectSlug[];

const includedSlugs = new Set<ProjectSlug>(professionalProjectSlugs);

export const professionalProjects = professionalProjectSlugs.map((slug) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing verified project: ${slug}`);
  return project;
}) satisfies Project[];

export function getProfessionalProject(slug: string) {
  if (!includedSlugs.has(slug as ProjectSlug)) return undefined;
  return professionalProjects.find((project) => project.slug === slug);
}

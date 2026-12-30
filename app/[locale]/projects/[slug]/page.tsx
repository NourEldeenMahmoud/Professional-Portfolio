import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Band, paint } from "~/components/band";
import { Demo } from "~/components/demos";
import { Lit } from "~/components/lit";
import { Top } from "~/components/top";
import { copy } from "~/content/copy";
import { allProjects, findProject, ofKind } from "~/content/projects";
import { isLocale } from "~/lib/i18n";

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = findProject(slug);
  if (!project || !isLocale(locale)) return {};
  return {
    title: project.name[locale],
    description: project.line[locale],
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: {
        en: `/en/projects/${slug}`,
        ar: `/ar/projects/${slug}`,
      },
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { locale, slug } = await params;
  const project = findProject(slug);
  if (!project || !isLocale(locale)) notFound();
  const c = copy[locale];
  const family = ofKind(project.kind);
  // Stay in the same section, then hand back to it after the last project.
  const next = family[family.indexOf(project) + 1];
  const section = `/${locale}#${project.kind}`;

  return (
    <div style={paint(project)} className="story">
      <Top
        locale={locale}
        other={`/${locale === "ar" ? "en" : "ar"}/projects/${slug}`}
        section={project.kind}
      />
      <main>
        <Band project={project} locale={locale} inside />

        <section className="what">
          <div className="wrap">
            <div data-rise>
              <h2>{c.what}</h2>
              <p>{project.what[locale]}</p>
            </div>
            <div data-rise>
              <h2>{c.mine}</h2>
              <p>{project.mine[locale]}</p>
            </div>
          </div>
        </section>

        {project.pillars ? (
          <section className="system">
            <div className="wrap">
              <h2 className="system-title" data-rise>
                {c.system}
              </h2>
              <ol className="pillars">
                {project.pillars.map((pillar, index) => (
                  <li key={pillar.title.en} className="pillar" data-rise>
                    <span className="pillar-num" aria-hidden>
                      0{index + 1}
                    </span>
                    <h3>{pillar.title[locale]}</h3>
                    <p>{pillar.text[locale]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : (
          <div className="tour">
            {project.shots.slice(1).map((shot) => (
              <section
                key={shot.src}
                className={shot.h > shot.w ? "wrap stop tall" : "wrap stop"}
              >
                <div data-rise>
                  <h2>{shot.cap?.[locale]}</h2>
                  <p>{shot.text?.[locale]}</p>
                </div>
                <Lit
                  shot={shot}
                  locale={locale}
                  depth={0.04}
                  sizes="(max-width: 999px) 92vw, 900px"
                />
              </section>
            ))}
          </div>
        )}
        {project.demo && (
          <section className="try">
            <div className="wrap">
              <div data-rise>
                <h2>{project.demo.title[locale]}</h2>
                <p>{project.demo.text[locale]}</p>
                <small>{c.simple}</small>
              </div>
              <Demo slug={slug} locale={locale} />
            </div>
          </section>
        )}
      </main>

      <Link
        href={next ? `/${locale}/projects/${next.slug}` : section}
        className="onward"
        style={paint(next ?? project)}
      >
        <span className="wrap">
          {next ? c.nextProject : c.backTo}
          <strong className="huge" data-cast>
            {next ? next.name[locale] : c[project.kind]}
          </strong>
        </span>
      </Link>
    </div>
  );
}

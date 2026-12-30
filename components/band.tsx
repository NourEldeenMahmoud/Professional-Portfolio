import Link from "next/link";
import type { CSSProperties } from "react";
import { copy } from "~/content/copy";
import { isBackend, type Project } from "~/content/projects";
import type { Locale } from "~/lib/i18n";
import { Lit } from "./lit";
import { ProjectPreview } from "./project-preview";

export const paint = ({ ground, shade }: Project) =>
  ({ "--ground": ground, "--shade": shade }) as CSSProperties;

/**
 * A project at full size. The home page and the project's own page open with
 * the same layout, so stepping inside never feels like landing elsewhere.
 */
export function Band({
  project,
  locale,
  inside = false,
}: {
  project: Project;
  locale: Locale;
  inside?: boolean;
}) {
  const c = copy[locale];
  const main = project.shots[0];
  const side = project.shots[project.side]!;
  const story = `/${locale}/projects/${project.slug}`;
  const pictures = (
    <>
      <Lit
        shot={main}
        locale={locale}
        depth={inside ? 0 : 0.05}
        eager={inside}
        sizes="(max-width: 999px) 92vw, 800px"
      />
      {!inside && (
        <Lit
          shot={side}
          locale={locale}
          depth={-0.1}
          className={side.h > side.w ? "side tall" : "side"}
          sizes="(max-width: 999px) 40vw, 320px"
        />
      )}
    </>
  );
  return (
    <section className={inside ? "band inside" : "band"} style={paint(project)}>
      <div className="wrap">
        <div className="band-heading">
          {inside ? (
            <h1
              className={
                project.name[locale].length > 14 ? "huge long" : "huge"
              }
              data-cast
            >
              {project.name[locale]}
            </h1>
          ) : (
            <h3 className="huge" data-cast>
              <Link href={story}>{project.name[locale]}</Link>
            </h3>
          )}
        </div>
        <div className="band-text">
          <p className="lead" data-rise>
            {inside ? project.line[locale] : project.short[locale]}
          </p>
          <ul className="chips" data-rise dir="ltr">
            {project.stack.map((tool) => (
              <li key={tool} className={isBackend(tool) ? "core" : ""}>
                {tool}
              </li>
            ))}
          </ul>
          <p data-rise>{project.role[locale]}</p>
          <p className="keys" data-rise>
            {!inside && (
              <Link className="key" href={story}>
                <span>{c.story}</span>
              </Link>
            )}
            {project.live && (
              <a
                className={inside ? "key" : "key plain"}
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                <span>{project.kind === "games" ? c.play : c.live}</span>
              </a>
            )}
            {project.trailer && (
              <a
                className={inside ? "key" : "key plain"}
                href={project.trailer}
                target="_blank"
                rel="noreferrer"
              >
                <span>{c.watch}</span>
              </a>
            )}
            {project.code && (
              <a
                className="key plain"
                href={project.code}
                target="_blank"
                rel="noreferrer"
              >
                <span>{c.code}</span>
              </a>
            )}
            {project.status && (
              <span className="status">{project.status[locale]}</span>
            )}
          </p>
        </div>
        {inside && project.kind === "web" ? (
          <ProjectPreview shots={project.shots} locale={locale} />
        ) : inside ? (
          <div className="band-shots">{pictures}</div>
        ) : (
          <Link href={story} className="band-shots" tabIndex={-1} aria-hidden>
            {pictures}
          </Link>
        )}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Band } from "~/components/band";
import { CopyEmail } from "~/components/copy-email";
import { HeroLight } from "~/components/hero-light";
import { Lit } from "~/components/lit";
import { Mark } from "~/components/mark";
import { Soon } from "~/components/soon";
import { Top } from "~/components/top";
import { Wall } from "~/components/wall";
import { Windows } from "~/components/windows";
import { copy, links, tools } from "~/content/copy";
import { ofKind } from "~/content/projects";
import { isLocale } from "~/lib/i18n";
import { siteUrl } from "~/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = copy[locale];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: copy.en.name,
    alternateName: copy.ar.name,
    jobTitle: "Full-stack .NET developer",
    url: `${siteUrl}/${locale}`,
    email: `mailto:${links.email}`,
    sameAs: [links.github, links.linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <a className="skip" href="#web">
        {c.skip}
      </a>

      <Top locale={locale} other={locale === "ar" ? "/en" : "/ar"} />

      <header className="hero" id="top">
        <HeroLight />
        <div className="hero-word" data-word aria-hidden>
          <noscript>
            <Mark />
          </noscript>
        </div>
        <div className="hero-text">
          <h1>{c.name}</h1>
          <p className="role">{c.role}</p>
          <p className="keys">
            <a className="key" href="#web">
              <span>{c.see}</span>
            </a>
            <a className="key plain" href={links.cv} download>
              <span>{c.cv}</span>
            </a>
          </p>
          <p className="hint">{c.hint}</p>
        </div>
      </header>

      <main>
        <div id="web">
          <div className="door">
            <h2 className="wrap huge" data-cast>
              {c.web}
            </h2>
          </div>
          <div className="stack">
            {ofKind("web").map((project) => (
              <Band key={project.slug} project={project} locale={locale} />
            ))}
          </div>
          <Soon name={c.nowName} kind={c.now} soon={c.soon} line={c.nowText} />
        </div>

        <Wall
          title={c.games}
          tiles={ofKind("games").map((game) => ({
            name: game.name[locale],
            line: game.short[locale],
            clip: game.shots[0].clip!,
            ground: game.ground,
            shade: game.shade,
            figure: game.figure!,
            href: `/${locale}/projects/${game.slug}`,
          }))}
        />

        <section id="desktop" className="desktop">
          <div className="wrap">
            <h2 className="huge" data-cast>
              {c.desktop}
            </h2>
            <Windows>
              {ofKind("desktop").map((project) => (
                <Link
                  key={project.slug}
                  className="cabinet"
                  draggable={false}
                  href={`/${locale}/projects/${project.slug}`}
                >
                  <div className="app-window" data-lit="0">
                    <svg className="cast" aria-hidden>
                      <polygon />
                    </svg>
                    <div className="app-frame">
                      <div
                        className="title-bar"
                        style={{ backgroundColor: project.ground }}
                      >
                        <strong>{project.name[locale]}</strong>
                        <svg
                          width="52"
                          height="14"
                          viewBox="0 0 52 14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden
                        >
                          <path d="M0 12h11M21 2h10v10H21zM41 2l10 10M51 2 41 12" />
                        </svg>
                      </div>
                      <div className="app-screens">
                        {project.shots.slice(0, 2).map((shot, index) => (
                          <Image
                            key={shot.src}
                            src={shot.src}
                            width={shot.w}
                            height={shot.h}
                            alt={index === 0 ? shot.alt[locale] : ""}
                            sizes="(max-width: 600px) 92vw, 45vw"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="app-caption">
                    {project.short[locale]}
                    <span aria-hidden>&#8599;</span>
                  </span>
                </Link>
              ))}
            </Windows>
          </div>
        </section>

        <section id="about" className="about">
          <div className="wrap">
            <Lit
              locale={locale}
              className="portrait"
              depth={-0.05}
              sizes="(max-width: 900px) 90vw, 420px"
              shot={{
                src: "/work/nour.webp",
                w: 900,
                h: 1080,
                alt: { en: copy.en.photo, ar: copy.ar.photo },
              }}
            />
            <div>
              <h2 data-rise>{c.aboutTitle}</h2>
              <p className="lead" data-rise>
                {c.aboutText}
              </p>
              <div className="tools" data-rise dir="ltr">
                {tools.map((row, index) => (
                  <p
                    key={row[0]}
                    className={index < 2 ? "core" : ""}
                    data-label={[c.backend, "", c.also][index]}
                  >
                    {row.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </p>
                ))}
              </div>
              <p data-rise data-label={c.studies}>
                <b>{c.study}</b>
              </p>
              <p data-rise data-label="">
                <a href={links.notes} target="_blank" rel="noreferrer">
                  {c.notes}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2 data-cast>{c.contactTitle}</h2>
          <a className="mail" href={`mailto:${links.email}`} dir="ltr">
            {links.email}
          </a>
          <p className="keys">
            <CopyEmail email={links.email} label={c.copy} done={c.copied} />
            <a
              className="key plain"
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
            </a>
            <a
              className="key plain"
              href={links.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
            </a>
            <a
              className="key plain"
              href={links.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <span>WhatsApp</span>
            </a>
            <a className="key plain" href={links.cv} download>
              <span>{c.cv}</span>
            </a>
          </p>
          <p className="sign">
            <a href="#top" aria-label={c.name}>
              <Mark />
            </a>
            {c.sign}
          </p>
        </div>
      </footer>
    </>
  );
}

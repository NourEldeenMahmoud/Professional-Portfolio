import Link from "next/link";
import { copy } from "~/content/copy";
import { ofKind, type Kind } from "~/content/projects";
import type { Locale } from "~/lib/i18n";
import { Mark } from "./mark";
import { Menu } from "./menu";

/** What sits at the head of a page. Only the sun stays when you scroll. */
export function Top({
  locale,
  other,
  section,
}: {
  locale: Locale;
  /** The same page in the other language. */
  other: string;
  /** Inside a project: the section to go back to. */
  section?: Kind;
}) {
  const c = copy[locale];
  const kids = (kind: Kind) =>
    ofKind(kind).map((project) => ({
      label: project.name[locale],
      href: `/${locale}/projects/${project.slug}`,
    }));
  const to = (id: string) => `/${locale}#${id}`;
  return (
    <>
      <nav className="top" aria-label={c.nav}>
        <div className="wrap">
          {section && (
            <>
              <Link href={`/${locale}`} aria-label={c.name}>
                <Mark />
              </Link>
              <Link href={to(section)} className="back">
                {c[section]}
              </Link>
            </>
          )}
          <Link
            href={other}
            lang={locale === "ar" ? "en" : "ar"}
            className="tongue"
          >
            {c.switchTo}
          </Link>
        </div>
      </nav>
      <Menu
        open={c.menu}
        close={c.close}
        entries={[
          { label: c.web, href: to("web"), children: kids("web") },
          { label: c.games, href: to("games"), children: kids("games") },
          { label: c.desktop, href: to("desktop"), children: kids("desktop") },
          { label: c.about, href: to("about") },
          { label: c.contact, href: to("contact") },
        ]}
      />
    </>
  );
}

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Scrollbar } from "~/components/scrollbar";
import { Sun } from "~/components/sun";
import { copy } from "~/content/copy";
import { isLocale, locales } from "~/lib/i18n";
import { siteUrl } from "~/lib/site";
import "../globals.css";

export const viewport: Viewport = { themeColor: "#ffc62b" };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = copy[locale];
  return {
    metadataBase: new URL(siteUrl),
    title: { default: c.title, template: `%s | ${c.name}` },
    description: c.description,
    openGraph: {
      type: "website",
      siteName: c.name,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: c.name }],
    },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      data-scroll-behavior="smooth"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <body>
        {children}
        <Sun />
        <Scrollbar />
      </body>
    </html>
  );
}

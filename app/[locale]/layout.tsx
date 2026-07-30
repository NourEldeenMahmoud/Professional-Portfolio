import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionProvider } from "@/components/providers/motion-provider";
import { isLocale, locales } from "~/lib/i18n";
import "../globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nour Eldeen Mahmoud | .NET Software Engineer",
    template: "%s | Nour Eldeen Mahmoud",
  },
  description:
    ".NET-centered software engineer building dependable backend and full-stack systems.",
};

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
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

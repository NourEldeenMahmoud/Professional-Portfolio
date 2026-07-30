import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfessionalHome } from "~/components/professional-home";
import { isLocale } from "~/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "ar"
      ? "نور الدين محمود | مطور .NET باك إند وفل ستاك"
      : "Nour Eldeen Mahmoud | .NET Backend & Full-Stack Developer";
  const description =
    locale === "ar"
      ? "معرض أعمال نور الدين محمود، مطور .NET يركز على أنظمة الباك إند والفل ستاك الموثوقة."
      : "The professional portfolio of Nour Eldeen Mahmoud, a .NET-centered developer focused on dependable backend and full-stack systems.";
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar" },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ProfessionalHome locale={locale} />;
}

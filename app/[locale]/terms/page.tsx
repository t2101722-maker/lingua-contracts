import { notFound } from "next/navigation";
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { isLocale, locales } from "@/lib/i18n";
import { termsDocs } from "@/lib/legal";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: `${termsDocs[locale].title} — LinguaContracts` };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalPage locale={locale} doc={termsDocs[locale]} base="/terms" />;
}

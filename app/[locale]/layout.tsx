import { notFound } from "next/navigation";
import CookieNotice from "@/components/CookieNotice";
import { getDict, htmlLangAttr, isLocale, locales, meta } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: meta[locale].title,
    description: meta[locale].description,
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
  };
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

  const d = getDict(locale);
  return (
    <div lang={htmlLangAttr(locale)}>
      {children}
      <CookieNotice
        locale={locale}
        text={d.cookie.text}
        linkLabel={d.cookie.link}
        accept={d.cookie.accept}
      />
    </div>
  );
}

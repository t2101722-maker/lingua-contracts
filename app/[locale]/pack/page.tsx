import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectPack from "@/components/ProjectPack";
import { getCurrentUser } from "@/lib/auth";
import { getDict, isLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function PackPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  const user = await getCurrentUser();

  const title =
    locale === "ru"
      ? "Пакет документов проекта"
      : locale === "kk"
        ? "Жоба құжаттарының пакеті"
        : "Project document pack";

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} base="/pack" section={undefined} />
      <main className="relative overflow-hidden">
        <div className="glow-warm pointer-events-none absolute inset-x-0 top-0 h-64" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs locale={locale} current={title} />
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-7 text-ink-soft">
            {locale === "ru"
              ? "Заполните данные сделки один раз и получите контракт, счёт и акт приёма-передачи в трёх языках."
              : locale === "kk"
                ? "Мәміле деректерін бір рет толтырып, үш тілде келісім, есеп және қабылдау-тапсыру актісін алыңыз."
                : "Fill the deal data once and get a contract, invoice and acceptance act in three languages."}
          </p>
          <div className="mt-9">
            <ProjectPack locale={locale} />
          </div>
          {!user && (
            <p className="mt-6 text-xs text-ink-soft">
              {locale === "ru"
                ? "Войдите в аккаунт, чтобы сохранять документы в историю."
                : locale === "kk"
                  ? "Құжаттарды тарихқа сақтау үшін аккаунтқа кіріңіз."
                  : "Sign in to save documents to your history."}
            </p>
          )}
        </div>
      </main>
      <Footer d={d} locale={locale} base="/pack" />
    </div>
  );
}
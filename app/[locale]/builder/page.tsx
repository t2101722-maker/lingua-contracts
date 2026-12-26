import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContractBuilder from "@/components/ContractBuilder";
import { getDict, isLocale } from "@/lib/i18n";

export default async function BuilderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} base="/builder" />
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <h1 className="font-serif text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl">
          {d.builder.title}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-ink-soft">
          {d.builder.subtitle}
        </p>
        <div className="mt-9">
          <ContractBuilder locale={locale} />
        </div>
      </main>
      <Footer d={d} />
    </div>
  );
}

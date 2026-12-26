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
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          {d.builder.title}
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-neutral-600">
          {d.builder.subtitle}
        </p>
        <div className="mt-8">
          <ContractBuilder locale={locale} />
        </div>
      </main>
      <Footer d={d} />
    </div>
  );
}

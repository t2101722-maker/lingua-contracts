import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDict, type Locale } from "@/lib/i18n";
import type { LegalDoc } from "@/lib/legal";

export default function LegalPage({
  locale,
  doc,
  base,
}: {
  locale: Locale;
  doc: LegalDoc;
  base: string;
}) {
  const d = getDict(locale);

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} base={base} />
      <main className="relative overflow-hidden">
        <div
          className="glow-warm pointer-events-none absolute inset-x-0 top-0 h-64"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-2 text-base leading-7 text-ink-soft">{doc.subtitle}</p>
          <p className="mt-3 text-xs text-ink-faint">{doc.updated}</p>

          <div className="mt-9 space-y-8 rounded-2xl border border-rule bg-white p-5 sm:p-8">
            {doc.sections.map((s) => (
              <section
                key={s.heading}
                id={s.id}
                className="scroll-mt-24"
              >
                <h2 className="text-lg font-semibold tracking-[-0.01em] text-ink">
                  {s.heading}
                </h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-2.5 text-sm leading-7 text-ink-soft">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-7 text-ink-soft">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer d={d} locale={locale} />
    </div>
  );
}

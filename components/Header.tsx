import Link from "next/link";
import { locales, type Dict, type Locale } from "@/lib/i18n";

const langLabel: Record<Locale, string> = { en: "EN", ru: "RU", kk: "KK" };

export default function Header({
  locale,
  nav,
  base = "",
}: {
  locale: Locale;
  nav: Dict["nav"];
  base?: string;
}) {
  const anchor = (id: string) => (base ? `/${locale}#${id}` : `#${id}`);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 font-semibold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold">
            LC
          </span>
          LinguaContracts
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href={anchor("features")} className="transition hover:text-white">
            {nav.features}
          </a>
          <a href={anchor("how")} className="transition hover:text-white">
            {nav.how}
          </a>
          <a href={anchor("pricing")} className="transition hover:text-white">
            {nav.pricing}
          </a>
          <a href={anchor("faq")} className="transition hover:text-white">
            {nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-white/10 bg-white/5 p-0.5 text-xs">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}${base}`}
                className={
                  "rounded-md px-2 py-1 font-medium transition " +
                  (l === locale
                    ? "bg-indigo-500 text-white"
                    : "text-slate-300 hover:text-white")
                }
              >
                {langLabel[l]}
              </Link>
            ))}
          </div>
          <Link
            href={`/${locale}/builder`}
            className="hidden rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400 sm:inline-flex"
          >
            {nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}

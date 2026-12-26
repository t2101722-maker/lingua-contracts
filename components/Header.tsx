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
    <header className="no-print sticky top-0 z-50 border-b border-black/[0.06] bg-[#FAF9F6]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 font-semibold tracking-tight text-neutral-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-xs font-bold text-white">
            LC
          </span>
          LinguaContracts
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-neutral-600 md:flex">
          <a href={anchor("features")} className="transition hover:text-neutral-900">
            {nav.features}
          </a>
          <a href={anchor("how")} className="transition hover:text-neutral-900">
            {nav.how}
          </a>
          <a href={anchor("pricing")} className="transition hover:text-neutral-900">
            {nav.pricing}
          </a>
          <a href={anchor("faq")} className="transition hover:text-neutral-900">
            {nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-black/10 bg-white p-0.5 text-xs">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}${base}`}
                className={
                  "rounded-md px-2 py-1 font-medium transition " +
                  (l === locale
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-500 hover:text-neutral-900")
                }
              >
                {langLabel[l]}
              </Link>
            ))}
          </div>
          <Link
            href={`/${locale}/builder`}
            className="hidden rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700 sm:inline-flex"
          >
            {nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}

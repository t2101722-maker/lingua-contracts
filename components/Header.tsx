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
    <header className="no-print sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5 text-ink"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[3px] bg-ink font-serif text-sm font-semibold text-paper">
            LC
          </span>
          <span className="font-serif text-lg font-medium tracking-tight">
            LinguaContracts
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-7 text-sm text-ink-soft md:flex"
        >
          <a href={anchor("features")} className="transition-colors duration-150 hover:text-accent">
            {nav.features}
          </a>
          <a href={anchor("how")} className="transition-colors duration-150 hover:text-accent">
            {nav.how}
          </a>
          <a href={anchor("pricing")} className="transition-colors duration-150 hover:text-accent">
            {nav.pricing}
          </a>
          <a href={anchor("faq")} className="transition-colors duration-150 hover:text-accent">
            {nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center rounded-[3px] border border-rule bg-white p-0.5 text-xs">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}${base}`}
                aria-current={l === locale ? "true" : undefined}
                className={
                  "rounded-[2px] px-2 py-1 font-medium transition-colors duration-150 " +
                  (l === locale
                    ? "bg-ink text-paper"
                    : "text-ink-faint hover:text-ink")
                }
              >
                {langLabel[l]}
              </Link>
            ))}
          </div>
          <Link
            href={`/${locale}/builder`}
            className="hidden rounded-[3px] bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent sm:inline-flex"
          >
            {nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}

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
    <header className="no-print sticky top-0 z-50 border-b border-rule/80 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-6">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5 text-ink"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink font-serif text-[13px] font-semibold leading-none text-paper">
            LC
          </span>
          <span className="hidden text-[15px] font-semibold tracking-[-0.02em] min-[420px]:inline">
            LinguaContracts
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-8 text-[13.5px] text-ink-soft md:flex"
        >
          <a
            href={anchor("features")}
            className="transition-colors duration-150 hover:text-ink"
          >
            {nav.features}
          </a>
          <a
            href={anchor("how")}
            className="transition-colors duration-150 hover:text-ink"
          >
            {nav.how}
          </a>
          <a
            href={anchor("pricing")}
            className="transition-colors duration-150 hover:text-ink"
          >
            {nav.pricing}
          </a>
          <a
            href={anchor("faq")}
            className="transition-colors duration-150 hover:text-ink"
          >
            {nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full border border-rule bg-white p-0.5 text-[11px]">
            {locales.map((l) => (
              <Link
                key={l}
                href={`/${l}${base}`}
                aria-current={l === locale ? "true" : undefined}
                className={
                  "rounded-full px-2.5 py-1 font-medium transition-colors duration-150 " +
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
            href={`/${locale}/dashboard`}
            className="inline-flex items-center rounded-full border border-rule bg-white px-3 py-2 text-[13px] font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:text-ink sm:px-4"
          >
            {nav.account}
          </Link>
          <Link
            href={`/${locale}/builder`}
            className="hidden items-center rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper transition-colors duration-150 hover:bg-accent lg:inline-flex"
          >
            {nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}

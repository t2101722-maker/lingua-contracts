import Link from "next/link";
import { locales, type Dict, type Locale } from "@/lib/i18n";

const langLabel: Record<Locale, string> = { en: "EN", ru: "RU", kk: "KK" };

export default function Footer({
  d,
  locale = "ru",
  base = "",
}: {
  d: Dict;
  locale?: Locale;
  base?: string;
}) {
  return (
    <footer className="no-print border-t border-rule bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5 text-ink">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink font-serif text-[13px] font-semibold leading-none text-paper">
                LC
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.02em]">
                LinguaContracts
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink-soft">
              {d.footer.tagline}
            </p>
            <a
              href="mailto:t2101722@gmail.com"
              className="mt-3 inline-block text-sm text-ink-soft underline underline-offset-2 transition-colors duration-150 hover:text-ink"
            >
              t2101722@gmail.com
            </a>
          </div>

          <div>
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-ink-faint">
              {d.nav.builder}
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              <li>
                <Link href={`/${locale}/builder`} className="hover:text-ink">
                  {d.nav.builder}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/invoices`} className="hover:text-ink">
                  {d.nav.invoices}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/dashboard`} className="hover:text-ink">
                  {d.nav.account}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#features`} className="hover:text-ink">
                  {d.nav.features}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#how`} className="hover:text-ink">
                  {d.nav.how}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/privacy`} className="hover:text-ink">
                  {d.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/terms`} className="hover:text-ink">
                  {d.footer.terms}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/security`} className="hover:text-ink">
                  {d.footer.security}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-ink-faint">
              {d.nav.pricing}
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              <li>
                <Link href={`/${locale}#pricing`} className="hover:text-ink">
                  {d.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#pro`} className="hover:text-ink">
                  Pro
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#faq`} className="hover:text-ink">
                  {d.nav.faq}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-ink-faint">
              EN · RU · KK
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {locales.map((l) => (
                <li key={l}>
                  <Link
                    href={`/${l}${base}`}
                    className={
                      "hover:text-ink " + (l === locale ? "text-ink" : "")
                    }
                  >
                    {langLabel[l]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-rule pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} LinguaContracts. {d.footer.rights}
          </span>
          <span>{d.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const homeLabel: Record<Locale, string> = {
  en: "Home",
  ru: "Главная",
  kk: "Басты",
};

export default function Breadcrumbs({
  locale,
  current,
}: {
  locale: Locale;
  current: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-faint">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link
            href={`/${locale}`}
            className="transition-colors duration-150 hover:text-ink"
          >
            {homeLabel[locale]}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-ink-soft">{current}</li>
      </ol>
    </nav>
  );
}
"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const langLabel: Record<Locale, string> = { en: "EN", ru: "RU", kk: "KK" };

export default function LangSwitcher({
  locale,
  locales,
  base = "",
}: {
  locale: Locale;
  locales: Locale[];
  base?: string;
}) {
  return (
    <div className="flex items-center rounded-full border border-rule bg-white p-0.5 text-[11px]">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${base}`}
          onClick={(e) => {
            if (typeof window === "undefined") return;
            const hash = window.location.hash;
            if (hash) {
              e.preventDefault();
              window.location.href = `/${l}${base}${hash}`;
            }
          }}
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
  );
}
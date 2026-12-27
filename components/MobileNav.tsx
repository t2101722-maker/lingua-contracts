"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";

export default function MobileNav({
  locale,
  nav,
  base = "",
}: {
  locale: Locale;
  nav: Dict["nav"];
  base?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const anchor = (id: string) => (base ? `/${locale}#${id}` : `#${id}`);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        panelRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-white text-ink transition-colors duration-150 hover:border-ink/25"
      >
        <span className="sr-only">Menu</span>
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {open ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <div
          ref={panelRef}
          id="mobile-menu"
          className="absolute left-0 right-0 top-16 z-40 border-b border-rule bg-white/95 px-5 py-4 shadow-lg backdrop-blur-xl sm:px-6"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1 text-[14px] text-ink-soft">
            <a
              href={anchor("features")}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {nav.features}
            </a>
            <a
              href={anchor("how")}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {nav.how}
            </a>
            <a
              href={anchor("pricing")}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {nav.pricing}
            </a>
            <a
              href={anchor("faq")}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {nav.faq}
            </a>
            <Link
              href={`/${locale}/pack`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {locale === "ru" ? "Пакет документов" : locale === "kk" ? "Құжаттар пакеті" : "Document pack"}
            </Link>
            <Link
              href={`/${locale}/builder`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {nav.builder}
            </Link>
            <Link
              href={`/${locale}/invoices`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {nav.invoices}
            </Link>
            <Link
              href={`/${locale}/dashboard`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-paper-deep hover:text-ink"
            >
              {nav.account}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "lc-cookie-ok-v1";

export default function CookieNotice({
  locale,
  text,
  linkLabel,
  accept,
}: {
  locale: string;
  text: string;
  linkLabel: string;
  accept: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      // storage unavailable: do not show the banner
    }
  }, []);

  function acceptCookies() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-[70] px-4 pb-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-rule bg-white px-5 py-4 text-sm leading-6 text-ink-soft shadow-[0_18px_50px_-20px_rgba(11,11,12,0.4)] sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0">
          {text}{" "}
          <Link
            href={`/${locale}/privacy#cookies`}
            className="font-medium text-accent underline underline-offset-2"
          >
            {linkLabel}
          </Link>
        </p>
        <button
          type="button"
          onClick={acceptCookies}
          className="min-h-[38px] shrink-0 self-start rounded-full bg-ink px-5 py-2 text-xs font-medium text-paper transition-colors duration-150 hover:bg-accent sm:self-auto"
        >
          {accept}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

export default function LogoutButton({
  locale,
  label,
}: {
  locale: string;
  label: string;
}) {
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    setBusy(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // the redirect still signs the user out visually
    }
    window.location.href = `/${locale}`;
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className="min-h-[36px] rounded-full border border-rule bg-white px-4 py-1.5 text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:text-ink disabled:opacity-60"
    >
      {label}
    </button>
  );
}

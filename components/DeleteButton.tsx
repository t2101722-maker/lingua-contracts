"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteButton({
  url,
  label,
  confirmText,
}: {
  url: string;
  label: string;
  confirmText: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    if (!window.confirm(confirmText)) return;
    setBusy(true);
    try {
      const res = await fetch(url, { method: "DELETE" });
      if (res.ok) router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className="min-h-[34px] rounded-full border border-transparent px-3 py-1.5 text-xs font-medium text-ink-faint transition-colors duration-150 hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
    >
      {label}
    </button>
  );
}

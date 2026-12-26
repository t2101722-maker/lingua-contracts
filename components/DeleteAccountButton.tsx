"use client";

import { useState } from "react";

type Props = {
  locale: string;
  title: string;
  text: string;
  button: string;
  confirm: string;
  cancel: string;
  passwordLabel: string;
  working: string;
  wrongPassword: string;
  tooMany: string;
  failed: string;
};

export default function DeleteAccountButton({
  locale,
  title,
  text,
  button,
  confirm,
  cancel,
  passwordLabel,
  working,
  wrongPassword,
  tooMany,
  failed,
}: Props) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!password) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.href = `/${locale}`;
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (data.error === "rate_limited") setError(tooMany);
      else if (data.error === "bad_credentials") setError(wrongPassword);
      else setError(failed);
    } catch {
      setError(failed);
    }
    setBusy(false);
  }

  return (
    <section className="mt-16 rounded-2xl border border-rule bg-white p-5 sm:p-6">
      <h2 className="text-base font-semibold tracking-[-0.01em] text-ink">
        {title}
      </h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-ink-soft">{text}</p>

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-4 min-h-[38px] rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-medium text-red-700 transition-colors duration-150 hover:bg-red-50"
        >
          {button}
        </button>
      ) : (
        <form onSubmit={handleDelete} className="mt-4 max-w-sm space-y-3">
          <div>
            <label
              htmlFor="account-delete-password"
              className="mb-1.5 block text-xs font-medium text-ink-soft"
            >
              {passwordLabel}
            </label>
            <input
              id="account-delete-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-rule bg-white px-3 py-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          {error && (
            <p role="alert" className="text-xs text-red-700">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={busy || !password}
              className="min-h-[38px] rounded-full bg-red-700 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? working : confirm}
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setPassword("");
                setError("");
              }}
              disabled={busy}
              className="min-h-[38px] rounded-full border border-rule bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:text-ink disabled:opacity-60"
            >
              {cancel}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

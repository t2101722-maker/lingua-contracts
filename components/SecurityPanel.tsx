"use client";

import { useState } from "react";

type Props = {
  locale: string;
  title: string;
  subtitle: string;
  points: string[];
  hasPassword: boolean;
  changePasswordTitle: string;
  setPasswordTitle: string;
  currentPasswordLabel: string;
  newPasswordLabel: string;
  changePasswordButton: string;
  changingPassword: string;
  passwordChanged: string;
  passwordSetHint: string;
  logoutAll: string;
  logoutAllWorking: string;
  errorWeakPassword: string;
  errorBadCredentials: string;
  errorRateLimited: string;
  errorGeneric: string;
};

export default function SecurityPanel({
  locale,
  title,
  subtitle,
  points,
  hasPassword,
  changePasswordTitle,
  setPasswordTitle,
  currentPasswordLabel,
  newPasswordLabel,
  changePasswordButton,
  changingPassword,
  passwordChanged,
  passwordSetHint,
  logoutAll,
  logoutAllWorking,
  errorWeakPassword,
  errorBadCredentials,
  errorRateLimited,
  errorGeneric,
}: Props) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordBusy, setPasswordBusy] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [hasLocalPassword, setHasLocalPassword] = useState(hasPassword);
  const [logoutBusy, setLogoutBusy] = useState(false);

  async function handlePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPasswordBusy(true);
    setPasswordMessage("");
    setPasswordError("");
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          hasLocalPassword
            ? { currentPassword, newPassword }
            : { newPassword }
        ),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        if (data.error === "weak_password") setPasswordError(errorWeakPassword);
        else if (data.error === "bad_credentials")
          setPasswordError(errorBadCredentials);
        else if (data.error === "rate_limited")
          setPasswordError(errorRateLimited);
        else setPasswordError(errorGeneric);
        setPasswordBusy(false);
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setHasLocalPassword(true);
      setPasswordMessage(passwordChanged);
    } catch {
      setPasswordError(errorGeneric);
    }
    setPasswordBusy(false);
  }

  async function handleLogoutAll() {
    setLogoutBusy(true);
    try {
      await fetch("/api/auth/logout-all", { method: "POST" });
    } catch {
      // the redirect still signs the user out visually
    }
    window.location.href = `/${locale}`;
  }

  return (
    <section className="mt-16 rounded-2xl border border-rule bg-white p-5 sm:p-6">
      <h2 className="text-base font-semibold tracking-[-0.01em] text-ink">
        {title}
      </h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-ink-soft">
        {subtitle}
      </p>

      <ul className="mt-4 space-y-2">
        {points.map((p) => (
          <li
            key={p}
            className="flex items-start gap-2.5 text-sm leading-6 text-ink-soft"
          >
            <span
              aria-hidden="true"
              className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            {p}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleLogoutAll}
          disabled={logoutBusy}
          className="min-h-[38px] rounded-full border border-rule bg-white px-4 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-paper disabled:opacity-60"
        >
          {logoutBusy ? logoutAllWorking : logoutAll}
        </button>
      </div>

      <div className="mt-7 border-t border-rule pt-6">
        <h3 className="text-sm font-semibold tracking-[-0.01em] text-ink">
          {hasLocalPassword ? changePasswordTitle : setPasswordTitle}
        </h3>
        {!hasLocalPassword && (
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-ink-soft">
            {passwordSetHint}
          </p>
        )}
        <form onSubmit={handlePassword} className="mt-4 max-w-sm space-y-3">
          {hasLocalPassword && (
            <div>
              <label
                htmlFor="security-current-password"
                className="mb-1.5 block text-xs font-medium text-ink-soft"
              >
                {currentPasswordLabel}
              </label>
              <input
                id="security-current-password"
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-lg border border-rule bg-white px-3 py-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>
          )}
          <div>
            <label
              htmlFor="security-new-password"
              className="mb-1.5 block text-xs font-medium text-ink-soft"
            >
              {newPasswordLabel}
            </label>
            <input
              id="security-new-password"
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-lg border border-rule bg-white px-3 py-2 text-sm text-ink outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          {passwordError && (
            <p role="alert" className="text-xs text-red-700">
              {passwordError}
            </p>
          )}
          {passwordMessage && (
            <p role="status" className="text-xs text-emerald-700">
              {passwordMessage}
            </p>
          )}
          <button
            type="submit"
            disabled={passwordBusy || !newPassword}
            className="min-h-[38px] rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors duration-150 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {passwordBusy ? changingPassword : changePasswordButton}
          </button>
        </form>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { getDict, type Locale } from "@/lib/i18n";

type Mode = "login" | "register";

const inputCls =
  "h-11 w-full rounded-lg border border-rule bg-white px-3.5 text-sm text-ink placeholder-ink-faint/70 outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function AuthForm({ locale }: { locale: Locale }) {
  const t = getDict(locale).account;
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  function errorText(code: string): string {
    switch (code) {
      case "invalid_email":
        return t.errorInvalidEmail;
      case "weak_password":
        return t.errorWeakPassword;
      case "email_taken":
        return t.errorEmailTaken;
      case "bad_credentials":
        return t.errorBadCredentials;
      case "rate_limited":
        return t.errorRateLimited;
      case "db_unavailable":
        return t.errorDb;
      default:
        return t.errorGeneric;
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(errorText(data.error ?? "server_error"));
        setSending(false);
        return;
      }
      window.location.href = `/${locale}/dashboard`;
    } catch {
      setError(t.errorGeneric);
      setSending(false);
    }
  }

  const isLogin = mode === "login";

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-rule bg-white p-6 shadow-[0_24px_60px_-38px_rgba(11,11,12,0.35)] sm:p-8">
        <div className="flex rounded-full border border-rule bg-paper-deep p-1 text-[13px]">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={
              "flex-1 rounded-full px-3 py-2 font-medium transition-colors duration-150 " +
              (isLogin ? "bg-ink text-paper" : "text-ink-soft hover:text-ink")
            }
          >
            {t.tabLogin}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={
              "flex-1 rounded-full px-3 py-2 font-medium transition-colors duration-150 " +
              (!isLogin ? "bg-ink text-paper" : "text-ink-soft hover:text-ink")
            }
          >
            {t.tabRegister}
          </button>
        </div>

        <h1 className="mt-7 text-2xl font-semibold tracking-[-0.03em] text-ink">
          {isLogin ? t.loginTitle : t.registerTitle}
        </h1>
        <p className="mt-2 text-sm leading-6 text-ink-soft">
          {isLogin ? t.loginSubtitle : t.registerSubtitle}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-xs font-medium text-ink-soft">
              {t.email}
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              required
              placeholder={t.emailPh}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="mb-1.5 block text-xs font-medium text-ink-soft">
              {t.password}
            </label>
            <input
              id="auth-password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              required
              placeholder={isLogin ? "" : t.passwordPh}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputCls}
            />
            {!isLogin && (
              <p className="mt-1.5 text-xs text-ink-faint">{t.passwordHint}</p>
            )}
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending
              ? t.submitting
              : isLogin
                ? t.submitLogin
                : t.submitRegister}
          </button>
          {!isLogin && (
            <p className="text-xs leading-5 text-ink-faint">
              {t.agreePrefix}{" "}
              <Link
                href={`/${locale}/terms`}
                className="text-ink-soft underline underline-offset-2 hover:text-ink"
              >
                {t.agreeTerms}
              </Link>{" "}
              {t.agreeAnd}{" "}
              <Link
                href={`/${locale}/privacy`}
                className="text-ink-soft underline underline-offset-2 hover:text-ink"
              >
                {t.agreePrivacy}
              </Link>
              .
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

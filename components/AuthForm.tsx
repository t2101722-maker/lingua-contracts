"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDict, type Locale } from "@/lib/i18n";
import type { OAuthProvider } from "@/lib/oauth";

type Mode = "login" | "register";

const inputCls =
  "h-11 w-full rounded-lg border border-rule bg-white px-3.5 text-sm text-ink placeholder-ink-faint/70 outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.1.82-.26.82-.58v-2.03c-3.34.73-4.04-1.6-4.04-1.6-.55-1.38-1.34-1.75-1.34-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.69.82.58A12 12 0 0 0 12 .5z" />
    </svg>
  );
}

function YandexIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FC3F1D] text-[10px] font-bold leading-none text-white"
    >
      Я
    </span>
  );
}

export default function AuthForm({
  locale,
  providers = [],
}: {
  locale: Locale;
  providers?: OAuthProvider[];
}) {
  const t = getDict(locale).account;
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // The OAuth callback sends the user back with ?error=... in the address.
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (!code) return;
    switch (code) {
      case "oauth_unavailable":
        setError(t.errorOauthUnavailable);
        break;
      case "oauth_conflict":
        setError(t.errorOauthConflict);
        break;
      case "rate_limited":
        setError(t.errorRateLimited);
        break;
      case "oauth_failed":
        setError(t.errorOauthFailed);
        break;
      default:
        setError(t.errorGeneric);
    }
    // Remove the code from the address so a reload starts clean.
    window.history.replaceState(null, "", window.location.pathname);
  }, [t]);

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

  const providerLabel: Record<OAuthProvider, string> = {
    google: t.oauthGoogle,
    github: t.oauthGithub,
    yandex: t.oauthYandex,
  };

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

        {providers.length > 0 && (
          <div className="mt-6">
            <div className="space-y-2.5">
              {providers.map((p) => (
                <a
                  key={p}
                  href={`/api/auth/oauth/${p}?locale=${locale}`}
                  className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-rule bg-white px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink/25 hover:bg-paper-deep"
                >
                  {p === "google" ? (
                    <GoogleIcon />
                  ) : p === "github" ? (
                    <GithubIcon />
                  ) : (
                    <YandexIcon />
                  )}
                  {providerLabel[p]}
                </a>
              ))}
            </div>
            <div className="my-6 flex items-center gap-3 text-xs text-ink-faint">
              <span className="h-px flex-1 bg-rule" />
              {t.oauthOr}
              <span className="h-px flex-1 bg-rule" />
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className={providers.length > 0 ? "space-y-4" : "mt-6 space-y-4"}
        >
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

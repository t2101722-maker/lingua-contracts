"use client";

import { useState } from "react";
import { IconCheck } from "@/components/Icons";
import ProPayment from "@/components/ProPayment";
import { getDict, type Locale } from "@/lib/i18n";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/t2101722@gmail.com";
const OWNER_EMAIL = "t2101722@gmail.com";

export default function ProSignup({ locale }: { locale: Locale }) {
  const t = getDict(locale).lead;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      // Send the request to FormSubmit (email) and to the site database (backup).
      // One working channel is enough.
      const [formOk, dbOk] = await Promise.all([
        fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: value,
            _subject: "LinguaContracts Pro request",
            _template: "table",
            message: `Pro request from ${value} (language: ${locale})`,
          }),
        })
          .then((res) => res.ok)
          .catch(() => false),
        fetch("/api/pro-request", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: value, locale }),
        })
          .then((res) => res.ok)
          .catch(() => false),
      ]);
      if (!formOk && !dbOk) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="pro" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-10 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-14 text-paper sm:px-12 sm:py-16">
        <div className="grid-bg-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="glow-warm-dark pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12.5px] font-medium text-paper/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F6A98C]" aria-hidden="true" />
            {t.badge}
          </p>
          <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-paper/65 sm:text-base">
            {t.subtitle}
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 max-w-lg"
          >
            <label htmlFor="pro-email" className="sr-only">
              {t.emailLabel}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="pro-email"
                type="email"
                required
                autoComplete="email"
                placeholder={t.emailPlaceholder}
                value={email}
                aria-invalid={status === "error"}
                aria-describedby={status === "error" ? "pro-email-error" : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                className="h-12 w-full rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm text-paper placeholder-paper/35 outline-none transition-colors duration-150 focus:border-[#F6A98C] focus:bg-white/10"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-paper px-6 text-sm font-medium text-ink transition-colors duration-150 hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? t.sending : t.button}
              </button>
            </div>

            {status === "success" && (
              <p role="status" className="mt-3 text-sm text-emerald-300">
                {t.success}
              </p>
            )}
            {status === "error" && (
              <p id="pro-email-error" role="alert" className="mt-3 text-sm text-red-300">
                {t.error}{" "}
                <a
                  href={`mailto:${OWNER_EMAIL}`}
                  className="underline decoration-red-300/50 underline-offset-2 hover:text-white"
                >
                  {OWNER_EMAIL}
                </a>
              </p>
            )}
            <p className="mt-3 text-xs leading-5 text-paper/45">{t.note}</p>
          </form>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {t.benefits.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-paper/75"
              >
                <IconCheck className="h-3.5 w-3.5 text-[#F6A98C]" />
                {item}
              </li>
            ))}
          </ul>

          <ProPayment locale={locale} />
        </div>
      </div>
    </section>
  );
}

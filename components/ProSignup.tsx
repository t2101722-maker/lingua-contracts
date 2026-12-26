"use client";

import { useState } from "react";
import { IconCheck } from "@/components/Icons";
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
      const res = await fetch(FORM_ENDPOINT, {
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
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="pro" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <div className="grid gap-10 rounded-3xl bg-neutral-900 p-8 text-white sm:p-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-neutral-200">
            {t.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 max-w-lg leading-relaxed text-neutral-300">
            {t.subtitle}
          </p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {t.benefits.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-neutral-200">
                <IconCheck className="h-4 w-4 shrink-0 text-[#E8926F]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10"
        >
          <label
            htmlFor="pro-email"
            className="block text-xs font-medium text-neutral-300"
          >
            {t.emailLabel}
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id="pro-email"
              type="email"
              required
              autoComplete="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-[#E8926F] focus:ring-2 focus:ring-[#E8926F]/30"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="shrink-0 rounded-lg bg-[#D97757] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C96545] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? t.sending : t.button}
            </button>
          </div>

          {status === "success" && (
            <p className="mt-3 text-sm text-emerald-300">{t.success}</p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm text-red-300">
              {t.error}{" "}
              <a
                href={`mailto:${OWNER_EMAIL}`}
                className="underline decoration-red-300/50 underline-offset-2 hover:text-white"
              >
                {OWNER_EMAIL}
              </a>
            </p>
          )}

          <p className="mt-3 text-xs text-neutral-400">{t.note}</p>
        </form>
      </div>
    </section>
  );
}

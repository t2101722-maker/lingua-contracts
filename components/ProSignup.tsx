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
    <section id="pro" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-8 sm:px-8 sm:py-10">
      <div className="grid gap-10 rounded-[3px] bg-ink p-8 text-paper sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="font-serif text-sm italic text-[#E8A18A]">
            {t.badge}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-paper/70">
            {t.subtitle}
          </p>
          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {t.benefits.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 border-t border-paper/15 pt-2.5 text-sm text-paper/85"
              >
                <IconCheck className="h-4 w-4 shrink-0 text-[#E8A18A]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[3px] border border-paper/15 bg-[#241F1B] p-5 sm:p-6"
        >
          <label
            htmlFor="pro-email"
            className="block text-xs font-medium text-paper/70"
          >
            {t.emailLabel}
          </label>
          <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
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
              className="w-full rounded-[3px] border border-transparent bg-paper px-3.5 py-2.5 text-sm text-ink placeholder-ink-faint/70 outline-none transition-colors duration-150 focus:border-[#E8A18A] focus:ring-2 focus:ring-[#E8A18A]/40"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[3px] bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#C24E27] disabled:cursor-not-allowed disabled:opacity-60"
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
            <p
              id="pro-email-error"
              role="alert"
              className="mt-3 text-sm text-red-300"
            >
              {t.error}{" "}
              <a
                href={`mailto:${OWNER_EMAIL}`}
                className="underline decoration-red-300/50 underline-offset-2 hover:text-white"
              >
                {OWNER_EMAIL}
              </a>
            </p>
          )}

          <p className="mt-3 text-xs leading-5 text-paper/55">{t.note}</p>
        </form>
      </div>
    </section>
  );
}

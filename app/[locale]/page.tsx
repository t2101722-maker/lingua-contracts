import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  IconArrowRight,
  IconBolt,
  IconCheck,
  IconDoc,
  IconGlobe,
  IconInvoice,
  IconLock,
  IconPrinter,
} from "@/components/Icons";
import { getDict, isLocale } from "@/lib/i18n";

const featureIcons: ComponentType<{ className?: string }>[] = [
  IconGlobe,
  IconDoc,
  IconInvoice,
  IconPrinter,
  IconLock,
  IconBolt,
];

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} />

      {/* Hero */}
      <section className="hero-glow relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
              {d.hero.badge}
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {d.hero.title1}{" "}
              <span className="gradient-text">{d.hero.title2}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {d.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/builder`}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
              >
                {d.hero.ctaPrimary}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                {d.hero.ctaSecondary}
              </a>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {d.hero.stats.map(([value, label]) => (
                <div key={label}>
                  <dt className="text-2xl font-bold text-white">{value}</dt>
                  <dd className="mt-1 text-xs text-slate-400">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mock document */}
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/20 to-violet-500/10 blur-2xl"
              aria-hidden
            />
            <div className="relative rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-widest text-slate-400">
                  {d.hero.mockTitle}
                </span>
                <div className="flex gap-1 text-[10px] font-semibold">
                  <span className="rounded bg-indigo-500 px-2 py-1 text-white">EN</span>
                  <span className="rounded bg-white/10 px-2 py-1 text-slate-300">RU</span>
                  <span className="rounded bg-white/10 px-2 py-1 text-slate-300">KK</span>
                </div>
              </div>
              <div className="mt-5 space-y-2.5">
                {d.hero.mockLines.map((line) => (
                  <p
                    key={line}
                    className="paper rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-200"
                  >
                    {line}
                  </p>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-6 text-[11px] text-slate-500">
                <div className="border-t border-white/20 pt-2">________________</div>
                <div className="border-t border-white/20 pt-2">________________</div>
              </div>
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                {d.hero.mockCheck.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <IconCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-white">
          {d.problems.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">
          {d.problems.subtitle}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {d.problems.items.map((item, i) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="text-sm font-bold text-indigo-300">
                0{i + 1}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-20 border-y border-white/10 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            {d.features.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">
            {d.features.subtitle}
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.features.items.map((item, i) => {
              const Icon = featureIcons[i % featureIcons.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-indigo-400/30"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="how" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            {d.steps.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">
            {d.steps.subtitle}
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {d.steps.items.map((item, i) => (
              <div key={item.title} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="scroll-mt-20 border-y border-white/10 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            {d.pricing.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">
            {d.pricing.subtitle}
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {d.pricing.plans.map((plan) => {
              const popular = Boolean(plan.popular);
              return (
                <div
                  key={plan.name}
                  className={
                    "relative flex flex-col rounded-2xl border p-6 " +
                    (popular
                      ? "border-indigo-400/50 bg-indigo-500/[0.08] shadow-xl shadow-indigo-500/10"
                      : "border-white/10 bg-slate-900/50")
                  }
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-3 py-1 text-[11px] font-semibold text-white">
                      {plan.popular}
                    </span>
                  )}
                  <div className="text-sm font-semibold text-indigo-300">
                    {plan.name}
                  </div>
                  <div className="mt-3 flex items-end gap-1.5">
                    <span className="text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="pb-1 text-sm text-slate-400">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{plan.desc}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                        <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/${locale}/builder`}
                    className={
                      "mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition " +
                      (popular
                        ? "bg-indigo-500 text-white hover:bg-indigo-400"
                        : "border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10")
                    }
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            {d.pricing.note}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            {d.faq.title}
          </h2>
          <div className="mt-10 space-y-3">
            {d.faq.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white">
                  {item.q}
                  <span className="text-lg leading-none text-indigo-300 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="hero-glow rounded-3xl border border-white/10 p-10 text-center">
          <h2 className="mx-auto max-w-2xl text-2xl font-bold text-white sm:text-3xl">
            {d.cta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">{d.cta.text}</p>
          <Link
            href={`/${locale}/builder`}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
          >
            {d.cta.button}
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer d={d} />
    </div>
  );
}

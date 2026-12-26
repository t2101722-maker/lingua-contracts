import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProSignup from "@/components/ProSignup";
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
      <section className="hero-mesh relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D97757]/25 bg-[#D97757]/10 px-3 py-1 text-xs font-medium text-[#A44B2E]">
              {d.hero.badge}
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl sm:leading-[1.08]">
              {d.hero.title1}{" "}
              <span className="gradient-text">{d.hero.title2}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
              {d.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/builder`}
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-700"
              >
                {d.hero.ctaPrimary}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center rounded-lg border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50"
              >
                {d.hero.ctaSecondary}
              </a>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-black/[0.07] pt-6">
              {d.hero.stats.map(([value, label]) => (
                <div key={label}>
                  <dt className="text-2xl font-bold tracking-tight text-neutral-900">
                    {value}
                  </dt>
                  <dd className="mt-1 text-xs text-neutral-500">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mock document */}
          <div className="relative">
            <div
              className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-[#D97757]/15 to-indigo-500/10 blur-2xl"
              aria-hidden
            />
            <div className="relative rounded-2xl border border-black/[0.07] bg-white p-6 shadow-xl shadow-black/[0.04] sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-widest text-neutral-400">
                  {d.hero.mockTitle}
                </span>
                <div className="flex gap-1 text-[10px] font-semibold">
                  <span className="rounded bg-neutral-900 px-2 py-1 text-white">EN</span>
                  <span className="rounded bg-neutral-100 px-2 py-1 text-neutral-500">RU</span>
                  <span className="rounded bg-neutral-100 px-2 py-1 text-neutral-500">KK</span>
                </div>
              </div>
              <div className="mt-5 space-y-2.5">
                {d.hero.mockLines.map((line) => (
                  <p
                    key={line}
                    className="paper rounded-lg border border-black/[0.05] bg-neutral-50 px-3 py-2 text-sm text-neutral-700"
                  >
                    {line}
                  </p>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-6 text-[11px] text-neutral-300">
                <div className="border-t border-neutral-300 pt-2">________________</div>
                <div className="border-t border-neutral-300 pt-2">________________</div>
              </div>
              <ul className="mt-6 space-y-2 border-t border-black/[0.06] pt-4 text-sm text-neutral-700">
                {d.hero.mockCheck.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <IconCheck className="h-4 w-4 shrink-0 text-[#D97757]" />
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
        <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900">
          {d.problems.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-neutral-600">
          {d.problems.subtitle}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {d.problems.items.map((item, i) => (
            <div
              key={item.title}
              className="rounded-2xl border border-black/[0.07] bg-white p-6 transition hover:shadow-lg hover:shadow-black/[0.04]"
            >
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D97757]/10 text-sm font-bold text-[#C25E3D]">
                {i + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-20 border-y border-black/[0.06] bg-white/60"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900">
            {d.features.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-neutral-600">
            {d.features.subtitle}
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.features.items.map((item, i) => {
              const Icon = featureIcons[i % featureIcons.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-black/[0.07] bg-white p-6 transition hover:border-[#D97757]/30 hover:shadow-lg hover:shadow-black/[0.04]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D97757]/10 text-[#C25E3D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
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
          <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900">
            {d.steps.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-neutral-600">
            {d.steps.subtitle}
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {d.steps.items.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/[0.07] bg-white p-6"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pro email signup */}
      <ProSignup locale={locale} />

      {/* Pricing */}
      <section
        id="pricing"
        className="scroll-mt-20 border-y border-black/[0.06] bg-white/60"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900">
            {d.pricing.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-neutral-600">
            {d.pricing.subtitle}
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {d.pricing.plans.map((plan) => {
              const popular = Boolean(plan.popular);
              const href = plan.name === "Free" ? `/${locale}/builder` : "#pro";
              return (
                <div
                  key={plan.name}
                  className={
                    "relative flex flex-col rounded-2xl border bg-white p-6 " +
                    (popular
                      ? "border-[#D97757]/50 shadow-xl shadow-[#D97757]/10"
                      : "border-black/[0.07]")
                  }
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#D97757] px-3 py-1 text-[11px] font-semibold text-white">
                      {plan.popular}
                    </span>
                  )}
                  <div className="text-sm font-semibold text-neutral-700">
                    {plan.name}
                  </div>
                  <div className="mt-3 flex items-end gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-neutral-900">
                      {plan.price}
                    </span>
                    <span className="pb-1 text-sm text-neutral-500">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-neutral-600">{plan.desc}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-neutral-700">
                        <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D97757]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={href}
                    className={
                      "mt-6 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition " +
                      (popular
                        ? "bg-neutral-900 text-white hover:bg-neutral-700"
                        : "border border-black/10 bg-white text-neutral-800 hover:bg-neutral-50")
                    }
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-neutral-500">
            {d.pricing.note}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900">
            {d.faq.title}
          </h2>
          <div className="mt-10 space-y-3">
            {d.faq.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-black/[0.07] bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-neutral-900">
                  {item.q}
                  <span className="text-lg leading-none text-[#D97757] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl bg-neutral-900 px-6 py-12 text-center text-white sm:px-10">
          <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
            {d.cta.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-300">{d.cta.text}</p>
          <Link
            href={`/${locale}/builder`}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-neutral-900 shadow-sm transition hover:bg-neutral-100"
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

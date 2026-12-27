import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProSignup from "@/components/ProSignup";
import SiteTour from "@/components/SiteTour";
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

const langNames = ["English", "Русский", "Қазақша"];
const langCodes = ["EN", "RU", "KK"];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
      {children}
    </p>
  );
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const flagship = d.features.items[0];
  const FlagshipIcon = featureIcons[0];
  const restFeatures = d.features.items.slice(1);
  const mock = d.builder.sample;

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} />

      {/* Hero */}
      <section
        id="tour-hero"
        className="relative scroll-mt-20 overflow-hidden border-b border-rule"
      >
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="glow-warm pointer-events-none absolute inset-x-0 top-0 h-[520px]" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-white/80 px-3.5 py-1.5 text-[12.5px] font-medium text-ink-soft shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {d.hero.badge}
            </p>
            <h1 className="mt-7 text-balance text-[2.35rem] font-semibold leading-[1.03] tracking-[-0.045em] text-ink sm:text-6xl sm:leading-[1.02] lg:text-[4.15rem]">
              {d.hero.title1}{" "}
              <span className="block text-accent">{d.hero.title2}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-[16.5px] leading-7 text-ink-soft sm:text-lg sm:leading-8">
              {d.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/${locale}/builder`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper shadow-[0_8px_24px_-8px_rgba(11,11,12,0.5)] transition-colors duration-150 hover:bg-accent"
              >
                {d.hero.ctaPrimary}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#pricing"
                className="inline-flex min-h-[46px] items-center rounded-full border border-rule bg-white/80 px-6 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink/30"
              >
                {d.hero.ctaSecondary}
              </a>
              <Link
                href={`/${locale}/pack`}
                className="inline-flex min-h-[46px] items-center rounded-full border border-rule bg-white/80 px-6 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink/30"
              >
                {locale === "ru" ? "Полный пакет документов" : locale === "kk" ? "Толық құжаттар пакеті" : "Full document pack"}
              </Link>
            </div>
            <div className="mt-4 flex justify-center">
              <SiteTour t={d.tour} />
            </div>
            <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-ink-faint">
              {d.hero.mockCheck.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <IconCheck className="h-3.5 w-3.5 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Product window */}
          <div
            id="tour-preview"
            className="reveal reveal-2 relative mx-auto mt-14 max-w-5xl scroll-mt-24"
          >
            <div
              className="pointer-events-none absolute -inset-x-6 -bottom-8 top-16 rounded-[40px] bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl border border-rule bg-white shadow-[0_40px_90px_-40px_rgba(11,11,12,0.45)]">
              {/* Window chrome */}
              <div className="flex items-center gap-3 border-b border-rule bg-paper-deep px-4 py-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E3DED5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E3DED5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E3DED5]" />
                </div>
                <div className="mx-auto hidden rounded-md border border-rule bg-white px-4 py-1 text-[11px] text-ink-faint sm:block">
                  linguacontracts.app/{locale}/builder
                </div>
                <span className="ml-auto text-[11px] font-medium text-ink-faint sm:ml-0">
                  EN · RU · KK
                </span>
              </div>

              <div className="grid md:grid-cols-[0.85fr_1.15fr]">
                {/* Form side */}
                <div className="space-y-4 border-b border-rule p-5 sm:p-7 md:border-b-0 md:border-r">
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-faint">
                      {d.builder.groupClient}
                    </div>
                    <div className="mt-2 rounded-lg border border-rule bg-paper-deep/60 px-3 py-2 text-[13px] text-ink">
                      {mock.clientName}
                    </div>
                    <div className="mt-2 rounded-lg border border-rule bg-paper-deep/60 px-3 py-2 text-[13px] text-ink-soft">
                      {mock.clientCountry}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-faint">
                      {d.builder.groupDeal}
                    </div>
                    <div className="mt-2 rounded-lg border border-rule bg-paper-deep/60 px-3 py-2 text-[13px] text-ink">
                      {mock.service}
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-rule bg-paper-deep/60 px-3 py-2 text-[13px] text-ink">
                        $1,500
                      </div>
                      <div className="rounded-lg border border-rule bg-paper-deep/60 px-3 py-2 text-[13px] text-ink-soft">
                        USD
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[12px] font-medium text-paper">
                      <IconDoc className="h-3.5 w-3.5" />
                      {d.builder.download}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-rule px-3.5 py-2 text-[12px] font-medium text-ink-soft">
                      {d.builder.print}
                    </span>
                  </div>
                </div>

                {/* Document side */}
                <div className="relative bg-paper-deep/70 p-5 sm:p-7">
                  <div className="mb-3 flex items-center gap-1 rounded-lg border border-rule bg-white p-0.5 text-[10px] font-semibold w-fit">
                    <span className="rounded-md bg-ink px-2 py-0.5 text-paper">EN</span>
                    <span className="px-2 py-0.5 text-ink-faint">RU</span>
                    <span className="px-2 py-0.5 text-ink-faint">KK</span>
                  </div>
                  <div className="paper relative rounded-lg border border-rule bg-white p-5 text-ink shadow-[0_18px_40px_-24px_rgba(11,11,12,0.35)] sm:p-7">
                    <div className="flex items-start justify-between gap-3 border-b border-rule pb-3">
                      <div>
                        <div className="font-sans text-[10px] text-ink-faint">№ LC-2026-014</div>
                        <div className="mt-1 text-[15px] font-semibold leading-snug">
                          {d.hero.mockTitle}
                        </div>
                      </div>
                      <IconLock className="h-4 w-4 shrink-0 text-ink-faint" />
                    </div>
                    <div className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                      {d.hero.mockLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-6 font-sans text-[10px] text-ink-faint">
                      <div className="border-t border-ink/40 pt-1.5">________________</div>
                      <div className="border-t border-ink/40 pt-1.5">________________</div>
                    </div>
                  </div>
                  <div
                    className="stamp absolute -bottom-4 right-4 hidden h-20 w-20 sm:grid"
                    aria-hidden="true"
                  >
                    <div>
                      <div className="text-2xl font-semibold">3</div>
                      <div className="mt-0.5 text-[7px] tracking-wide">EN·RU·KK</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <dl className="reveal reveal-3 mx-auto mt-16 grid max-w-4xl grid-cols-3 divide-x divide-rule border-y border-rule">
            {d.hero.stats.map(([value, label]) => (
              <div key={label} className="px-4 py-6 text-center sm:px-8">
                <dt className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                  {value}
                </dt>
                <dd className="mt-2 text-xs leading-snug text-ink-soft sm:text-[13px]">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Problems */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
        <div className="max-w-2xl">
          <Eyebrow>01</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
            {d.problems.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-ink-soft">
            {d.problems.subtitle}
          </p>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {d.problems.items.map((item, i) => (
            <li
              key={item.title}
              className="group relative rounded-2xl border border-rule bg-white p-6 transition-all duration-200 hover:border-ink/20 hover:shadow-[0_20px_40px_-28px_rgba(11,11,12,0.35)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-rule bg-paper-deep text-xs font-semibold text-ink-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-10 bg-rule transition-colors duration-200 group-hover:bg-accent" />
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-16 border-y border-rule bg-paper-deep"
      >
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <Eyebrow>02</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
                {d.features.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-ink-soft">
              {d.features.subtitle}
            </p>
          </div>

          {/* Flagship */}
          <div className="relative mt-12 overflow-hidden rounded-2xl bg-ink text-paper">
            <div className="grid-bg-dark pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="glow-warm-dark pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative grid md:grid-cols-[1.15fr_0.85fr]">
              <div className="p-8 sm:p-10">
                <h3 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                  {flagship.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-paper/65">
                  {flagship.text}
                </p>
                <ul className="mt-9">
                  {langNames.map((name, i) => (
                    <li
                      key={name}
                      className="flex items-baseline justify-between border-t border-white/10 py-4"
                    >
                      <span className="text-2xl font-medium tracking-[-0.02em] sm:text-[1.75rem]">
                        {name}
                      </span>
                      <span className="rounded-full border border-[#F6A98C]/30 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.08em] text-[#F6A98C]">
                        {langCodes[i]}
                      </span>
                    </li>
                  ))}
                  <li className="border-t border-white/10" />
                </ul>
              </div>
              <div className="flex flex-col justify-between gap-8 border-t border-white/10 bg-white/[0.03] p-8 sm:p-10 md:border-l md:border-t-0">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F6A98C]">
                  <FlagshipIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-lg leading-7 text-paper/85">
                    {d.hero.mockCheck[0]}
                  </p>
                  <p className="mt-2 text-sm text-paper/45">
                    English · Русский · Қазақша
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting features */}
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {restFeatures.map((item, idx) => {
              const Icon = featureIcons[(idx + 1) % featureIcons.length];
              return (
                <li
                  key={item.title}
                  className={
                    "rounded-2xl border border-rule bg-white p-6 transition-all duration-200 hover:border-ink/20 hover:shadow-[0_20px_40px_-28px_rgba(11,11,12,0.35)] " +
                    (idx >= restFeatures.length - 2
                      ? "lg:col-span-3"
                      : "lg:col-span-2")
                  }
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-paper-deep text-accent">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Steps */}
      <section id="how" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <Eyebrow>03</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
                {d.steps.title}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-ink-soft">
              {d.steps.subtitle}
            </p>
          </div>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {d.steps.items.map((item, i) => (
              <li key={item.title} className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-paper">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-rule" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-ink-soft">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pro email signup */}
      <ProSignup locale={locale} />

      {/* Pricing */}
      <section
        id="pricing"
        className="scroll-mt-16 border-y border-rule bg-paper-deep"
      >
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>04</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
              {d.pricing.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-soft">
              {d.pricing.subtitle}
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl items-stretch gap-5 sm:grid-cols-2">
            {d.pricing.plans.map((plan) => {
              const popular = Boolean(plan.popular);
              const href = plan.name === "Free" ? `/${locale}/builder` : "#pro";
              return (
                <div
                  key={plan.name}
                  className={
                    "relative flex flex-col rounded-2xl border p-7 " +
                    (popular
                      ? "border-ink bg-ink text-paper shadow-[0_30px_60px_-30px_rgba(11,11,12,0.6)] lg:-my-3 lg:py-10"
                      : "border-rule bg-white")
                  }
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-base font-semibold tracking-[-0.01em]">
                      {plan.name}
                    </span>
                    {plan.popular && (
                      <span className="rounded-full border border-[#F6A98C]/40 px-2.5 py-0.5 text-[11px] font-medium text-[#F6A98C]">
                        {plan.popular}
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-end gap-1.5">
                    <span className="text-5xl font-semibold leading-none tracking-[-0.04em]">
                      {plan.price}
                    </span>
                    <span
                      className={
                        "pb-1 text-sm " +
                        (popular ? "text-paper/55" : "text-ink-faint")
                      }
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={
                      "mt-3 text-sm " +
                      (popular ? "text-paper/65" : "text-ink-soft")
                    }
                  >
                    {plan.desc}
                  </p>
                  <ul
                    className={
                      "mt-6 flex-1 space-y-3 border-t pt-6 " +
                      (popular ? "border-white/10" : "border-rule")
                    }
                  >
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className={
                          "flex items-start gap-2.5 text-sm " +
                          (popular ? "text-paper/85" : "text-ink-soft")
                        }
                      >
                        <IconCheck
                          className={
                            "mt-0.5 h-4 w-4 shrink-0 " +
                            (popular ? "text-[#F6A98C]" : "text-accent")
                          }
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={href}
                    className={
                      "mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-150 " +
                      (popular
                        ? "bg-paper text-ink hover:bg-accent hover:text-white"
                        : "border border-rule bg-white text-ink hover:border-ink hover:bg-ink hover:text-paper")
                    }
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-ink-faint">
            {d.pricing.note}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16">
        <div className="mx-auto max-w-2xl px-5 py-24 sm:px-6">
          <h2 className="text-center text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
            {d.faq.title}
          </h2>
          <div className="mt-10 border-t border-rule">
            {d.faq.items.map((item) => (
              <details key={item.q} className="group border-b border-rule">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-medium tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-accent">
                  {item.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule text-base font-normal leading-none text-ink-soft transition-transform duration-200 group-open:rotate-45 group-open:border-accent group-open:text-accent">
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-10 text-sm leading-7 text-ink-soft">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="scroll-mt-16 border-y border-rule bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6">
          <div className="max-w-2xl">
            <Eyebrow>{d.trust.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
              {d.trust.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-soft">
              {d.trust.subtitle}
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {d.trust.items.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-rule bg-white p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-accent-tint text-accent">
                  <IconCheck className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-[-0.01em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-rule bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                {d.trust.ownerTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                {d.trust.ownerText}
              </p>
            </div>
            <a
              href="mailto:t2101722@gmail.com"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent"
            >
              t2101722@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-20 text-center text-paper sm:px-12">
          <div className="grid-bg-dark pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="glow-warm-dark pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="stamp pointer-events-none absolute right-8 top-8 hidden h-20 w-20 opacity-90 sm:grid"
            aria-hidden="true"
          >
            <div>
              <div className="text-2xl font-semibold">3</div>
              <div className="mt-0.5 text-[7px] tracking-wide">EN·RU·KK</div>
            </div>
          </div>
          <h2 className="relative mx-auto max-w-2xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.75rem]">
            {d.cta.title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base leading-7 text-paper/65">
            {d.cta.text}
          </p>
          <Link
            href={`/${locale}/builder`}
            className="relative mt-9 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-accent hover:text-white"
          >
            {d.cta.button}
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer d={d} locale={locale} />
    </div>
  );
}

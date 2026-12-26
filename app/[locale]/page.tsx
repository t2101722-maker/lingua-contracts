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

const langNames = ["English", "Русский", "Қазақша"];
const langCodes = ["EN", "RU", "KK"];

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

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} />

      {/* Hero */}
      <section className="hero-backdrop relative overflow-hidden border-b border-rule">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 pb-24 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-20">
          <div className="reveal">
            <p className="font-serif text-base italic text-accent">
              {d.hero.badge}
            </p>
            <h1 className="mt-4 font-serif text-[2.3rem] font-medium leading-[1.07] tracking-[-0.01em] text-ink sm:text-6xl sm:leading-[1.05]">
              {d.hero.title1}{" "}
              <em className="italic text-accent">{d.hero.title2}</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg sm:leading-8">
              {d.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={`/${locale}/builder`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent"
              >
                {d.hero.ctaPrimary}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#pricing"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink underline decoration-rule decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-accent"
              >
                {d.hero.ctaSecondary}
              </a>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-rule border-y border-rule">
              {d.hero.stats.map(([value, label], i) => (
                <div key={label} className={i === 0 ? "py-4 pr-4" : "px-4 py-4"}>
                  <dt className="font-serif text-3xl font-medium leading-none text-ink">
                    {value}
                  </dt>
                  <dd className="mt-2 text-xs leading-snug text-ink-faint">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Document mock */}
          <div className="reveal reveal-late relative mx-auto w-full max-w-md lg:mx-0">
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-1 rounded-[3px] border border-rule bg-paper-deep"
              aria-hidden="true"
            />
            <div className="relative rounded-[3px] border border-rule bg-white p-6 shadow-[0_18px_40px_-24px_rgba(27,24,21,0.4)] sm:p-8">
              <div className="flex items-start justify-between gap-3 border-b border-rule pb-4">
                <div>
                  <div className="text-[11px] text-ink-faint">№ LC-2026-014</div>
                  <div className="paper mt-1 text-sm font-semibold leading-snug text-ink">
                    {d.hero.mockTitle}
                  </div>
                </div>
                <div className="flex shrink-0 gap-1 rounded-[3px] border border-rule p-0.5 text-[10px] font-semibold">
                  <span className="rounded-[2px] bg-ink px-1.5 py-0.5 text-paper">
                    EN
                  </span>
                  <span className="px-1.5 py-0.5 text-ink-faint">RU</span>
                  <span className="px-1.5 py-0.5 text-ink-faint">KK</span>
                </div>
              </div>
              <div className="paper mt-5 space-y-3 text-[15px] leading-relaxed text-ink-soft">
                {d.hero.mockLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="paper mt-7 grid grid-cols-2 gap-8 text-[11px] text-ink-faint">
                <div className="border-t border-ink/40 pt-2">
                  ________________
                </div>
                <div className="border-t border-ink/40 pt-2">
                  ________________
                </div>
              </div>
              <ul className="mt-6 space-y-2 border-t border-rule pt-4 text-sm text-ink-soft">
                {d.hero.mockCheck.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <IconCheck className="h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="stamp absolute -bottom-7 -right-4 hidden h-24 w-24 sm:grid lg:-right-7"
              aria-hidden="true"
            >
              <div>
                <div className="text-3xl font-semibold">3</div>
                <div className="mt-0.5 text-[8px] tracking-wide">EN·RU·KK</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
              {d.problems.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-ink-soft">
              {d.problems.subtitle}
            </p>
          </div>
          <ol className="divide-y divide-rule border-y border-rule">
            {d.problems.items.map((item, i) => (
              <li
                key={item.title}
                className="grid grid-cols-[3.5rem_1fr] gap-4 py-7"
              >
                <span className="font-serif text-2xl italic text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-20 border-y border-rule bg-paper-deep/60"
      >
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl font-serif text-3xl font-medium leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
              {d.features.title}
            </h2>
            <p className="max-w-sm text-sm leading-6 text-ink-soft">
              {d.features.subtitle}
            </p>
          </div>

          {/* Flagship */}
          <div className="mt-12 grid overflow-hidden rounded-[3px] bg-ink text-paper md:grid-cols-[1.15fr_0.85fr]">
            <div className="p-8 sm:p-10">
              <h3 className="font-serif text-2xl font-medium sm:text-3xl">
                {flagship.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-paper/70">
                {flagship.text}
              </p>
              <ul className="mt-8">
                {langNames.map((name, i) => (
                  <li
                    key={name}
                    className="flex items-baseline justify-between border-t border-paper/15 py-3.5"
                  >
                    <span className="font-serif text-2xl sm:text-[1.7rem]">
                      {name}
                    </span>
                    <span className="font-serif text-xs italic text-[#E8A18A]">
                      {langCodes[i]}
                    </span>
                  </li>
                ))}
                <li className="border-t border-paper/15" />
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-8 border-t border-paper/15 bg-[#241F1B] p-8 sm:p-10 md:border-l md:border-t-0">
              <FlagshipIcon className="h-14 w-14 text-[#E8A18A]" />
              <p className="font-serif text-lg italic leading-relaxed text-paper/80">
                {d.hero.mockCheck[0]}
              </p>
            </div>
          </div>

          {/* Supporting features: divided list, not identical cards */}
          <ul className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {restFeatures.map((item, idx) => {
              const Icon = featureIcons[(idx + 1) % featureIcons.length];
              return (
                <li key={item.title} className="flex gap-4 border-t border-rule pt-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-rule bg-white text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                      {item.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Steps */}
      <section id="how" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
              {d.steps.title}
            </h2>
            <p className="max-w-sm text-sm leading-6 text-ink-soft">
              {d.steps.subtitle}
            </p>
          </div>
          <ol className="mt-12 grid gap-10 border-t border-rule pt-10 md:grid-cols-3 md:gap-12">
            {d.steps.items.map((item, i) => (
              <li key={item.title}>
                <div className="font-serif text-5xl italic leading-none text-accent/80">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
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
        className="scroll-mt-20 border-y border-rule bg-paper-deep/60"
      >
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <h2 className="font-serif text-3xl font-medium leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
            {d.pricing.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink-soft">
            {d.pricing.subtitle}
          </p>

          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
            {d.pricing.plans.map((plan) => {
              const popular = Boolean(plan.popular);
              const href = plan.name === "Free" ? `/${locale}/builder` : "#pro";
              return (
                <div
                  key={plan.name}
                  className={
                    "flex flex-col rounded-[3px] border p-7 " +
                    (popular
                      ? "border-ink bg-ink text-paper"
                      : "border-rule bg-white")
                  }
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className={
                        "font-serif text-xl font-medium " +
                        (popular ? "text-paper" : "text-ink")
                      }
                    >
                      {plan.name}
                    </span>
                    {plan.popular && (
                      <span className="font-serif text-xs italic text-[#E8A18A]">
                        {plan.popular}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-end gap-1.5">
                    <span
                      className={
                        "font-serif text-5xl font-medium leading-none " +
                        (popular ? "text-paper" : "text-ink")
                      }
                    >
                      {plan.price}
                    </span>
                    <span
                      className={
                        "pb-1 text-sm " +
                        (popular ? "text-paper/60" : "text-ink-faint")
                      }
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={
                      "mt-3 text-sm " +
                      (popular ? "text-paper/70" : "text-ink-soft")
                    }
                  >
                    {plan.desc}
                  </p>
                  <ul
                    className={
                      "mt-6 flex-1 space-y-3 border-t pt-6 " +
                      (popular ? "border-paper/15" : "border-rule")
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
                            (popular ? "text-[#E8A18A]" : "text-accent")
                          }
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={href}
                    className={
                      "mt-8 inline-flex min-h-[44px] items-center justify-center rounded-[3px] px-4 py-2.5 text-sm font-medium transition-colors duration-150 " +
                      (popular
                        ? "bg-paper text-ink hover:bg-accent hover:text-white"
                        : "border border-ink/20 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper")
                    }
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-xs text-ink-faint">{d.pricing.note}</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
          <h2 className="text-center font-serif text-3xl font-medium tracking-[-0.01em] text-ink sm:text-4xl">
            {d.faq.title}
          </h2>
          <div className="mt-10 border-t border-rule">
            {d.faq.items.map((item) => (
              <details key={item.q} className="group border-b border-rule">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-serif text-lg font-medium text-ink transition-colors duration-150 hover:text-accent">
                  {item.q}
                  <span className="font-sans text-xl font-normal leading-none text-accent transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-6 pr-8 text-sm leading-7 text-ink-soft">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="relative overflow-hidden rounded-[3px] bg-ink px-6 py-16 text-center text-paper sm:px-12">
          <div
            className="stamp pointer-events-none absolute right-6 top-6 hidden h-24 w-24 opacity-80 sm:grid"
            aria-hidden="true"
          >
            <div>
              <div className="text-3xl font-semibold">3</div>
              <div className="mt-0.5 text-[8px] tracking-wide">EN·RU·KK</div>
            </div>
          </div>
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl">
            {d.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-paper/70">
            {d.cta.text}
          </p>
          <Link
            href={`/${locale}/builder`}
            className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-[3px] bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-accent hover:text-white"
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

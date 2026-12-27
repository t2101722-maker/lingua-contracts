"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  buildContract,
  contractToHtml,
  contractToText,
  type ContractInput,
  type PaymentTerms,
} from "@/lib/contract";
import { getDict, type Locale } from "@/lib/i18n";
import type { PackPrefill } from "@/lib/pack";

const STORAGE_KEY = "lingua-contracts-builder-v1";

const LANGS: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "kk", label: "KK" },
];

const CURRENCIES = ["USD", "EUR", "GBP", "KZT", "RUB"];

const inputCls =
  "w-full min-w-0 rounded-lg border border-rule bg-white px-3 py-2 text-sm text-ink placeholder-ink-faint/70 outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20";
const labelCls = "mb-1.5 block text-xs font-medium text-ink-soft";

type InitialContract = {
  id: string;
  locale: Locale;
  input: ContractInput;
};

export type { PackPrefill };

type SaveState = "idle" | "saving" | "saved" | "error" | "auth" | "limit";

function isoPlus(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function sample(locale: Locale): ContractInput {
  const s = getDict(locale).builder.sample;
  return {
    freelancerName: s.freelancerName,
    freelancerDetails: "",
    clientName: s.clientName,
    clientCountry: s.clientCountry,
    service: s.service,
    amount: "1500",
    currency: "USD",
    startDate: isoPlus(0),
    deadline: isoPlus(14),
    paymentTerms: "split",
    governingLaw: s.governingLaw,
  };
}

export default function ContractBuilder({
  locale,
  isSignedIn = false,
  initial = null,
  prefill = null,
}: {
  locale: Locale;
  isSignedIn?: boolean;
  initial?: InitialContract | null;
  prefill?: PackPrefill | null;
}) {
  const t = getDict(locale).builder;
  const acc = getDict(locale).account;

  const [input, setInput] = useState<ContractInput>(() => {
    const base = initial ? { ...sample(locale), ...initial.input } : sample(locale);
    if (prefill) {
      return {
        ...base,
        ...(prefill.freelancerName ? { freelancerName: prefill.freelancerName } : {}),
        ...(prefill.freelancerDetails ? { freelancerDetails: prefill.freelancerDetails } : {}),
        ...(prefill.clientName ? { clientName: prefill.clientName } : {}),
        ...(prefill.clientCountry ? { clientCountry: prefill.clientCountry } : {}),
        ...(prefill.service ? { service: prefill.service } : {}),
        ...(prefill.amount ? { amount: prefill.amount } : {}),
        ...(prefill.currency ? { currency: prefill.currency } : {}),
        ...(prefill.startDate ? { startDate: prefill.startDate } : {}),
        ...(prefill.deadline ? { deadline: prefill.deadline } : {}),
        ...(prefill.governingLaw ? { governingLaw: prefill.governingLaw } : {}),
        ...(prefill.paymentTerms ? { paymentTerms: prefill.paymentTerms as ContractInput["paymentTerms"] } : {}),
      };
    }
    return base;
  });
  const [ready, setReady] = useState(false);
  const [previewLocale, setPreviewLocale] = useState<Locale>(
    initial?.locale ?? locale
  );
  const [copied, setCopied] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(initial?.id ?? null);
  const [saveState, setSaveState] = useState<SaveState>("idle");

  // Load a saved draft from the browser (only for a brand new contract).
  useEffect(() => {
    if (!initial && !prefill) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as Partial<ContractInput>;
          setInput({ ...sample(locale), ...saved });
        }
      } catch {
        // ignore broken drafts
      }
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save the draft on every change.
  useEffect(() => {
    if (!ready || initial || prefill) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(input));
    } catch {
      // storage may be unavailable
    }
  }, [input, ready, initial]);

  const doc = useMemo(
    () => buildContract(previewLocale, input),
    [previewLocale, input]
  );

  function update<K extends keyof ContractInput>(key: K, value: ContractInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
    if (saveState === "saved" || saveState === "error" || saveState === "limit") setSaveState("idle");
  }

  function download() {
    const blob = new Blob([contractToHtml(doc)], {
      type: "text/html;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contract-${previewLocale}-${doc.number}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function print() {
    window.print();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(contractToText(doc));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard may be unavailable
    }
  }

  function reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setInput(sample(locale));
    setSaveState("idle");
  }

  async function save() {
    if (!isSignedIn && !savedId) {
      setSaveState("auth");
      return;
    }
    setSaveState("saving");
    try {
      const url = savedId ? `/api/contracts/${savedId}` : "/api/contracts";
      const res = await fetch(url, {
        method: savedId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale: previewLocale, input }),
      });
      if (res.status === 401) {
        setSaveState("auth");
        return;
      }
      if (res.status === 402) {
        setSaveState("limit");
        return;
      }
      if (!res.ok) {
        setSaveState("error");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        contract?: { id?: string };
      };
      if (data.contract?.id) setSavedId(data.contract.id);
      setSaveState("saved");
    } catch {
      setSaveState("error");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Form */}
      <form
        className="no-print space-y-6 lg:col-span-5"
        onSubmit={(e) => e.preventDefault()}
      >
        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupYou}
          </legend>
          <div className="mt-3 space-y-4">
            <div>
              <label htmlFor="freelancerName" className={labelCls}>
                {t.freelancerName}
              </label>
              <input
                id="freelancerName"
                className={inputCls}
                value={input.freelancerName}
                onChange={(e) => update("freelancerName", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="freelancerDetails" className={labelCls}>
                {t.freelancerDetails}
              </label>
              <input
                id="freelancerDetails"
                className={inputCls}
                value={input.freelancerDetails}
                onChange={(e) => update("freelancerDetails", e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupClient}
          </legend>
          <div className="mt-3 space-y-4">
            <div>
              <label htmlFor="clientName" className={labelCls}>
                {t.clientName}
              </label>
              <input
                id="clientName"
                className={inputCls}
                value={input.clientName}
                onChange={(e) => update("clientName", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="clientCountry" className={labelCls}>
                {t.clientCountry}
              </label>
              <input
                id="clientCountry"
                className={inputCls}
                value={input.clientCountry}
                onChange={(e) => update("clientCountry", e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupDeal}
          </legend>
          <div className="mt-3 space-y-4">
            <div>
              <label htmlFor="service" className={labelCls}>
                {t.service}
              </label>
              <textarea
                id="service"
                rows={3}
                className={inputCls}
                placeholder={t.servicePh}
                value={input.service}
                onChange={(e) => update("service", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="min-w-0">
                <label htmlFor="startDate" className={labelCls}>
                  {t.startDate}
                </label>
                <input
                  id="startDate"
                  type="date"
                  className={inputCls}
                  value={input.startDate}
                  onChange={(e) => update("startDate", e.target.value)}
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="deadline" className={labelCls}>
                  {t.deadline}
                </label>
                <input
                  id="deadline"
                  type="date"
                  className={inputCls}
                  value={input.deadline}
                  onChange={(e) => update("deadline", e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="governingLaw" className={labelCls}>
                {t.governingLaw}
              </label>
              <input
                id="governingLaw"
                className={inputCls}
                placeholder={t.lawPh}
                value={input.governingLaw}
                onChange={(e) => update("governingLaw", e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupPayment}
          </legend>
          <div className="mt-3 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="min-w-0">
                <label htmlFor="amount" className={labelCls}>
                  {t.amount}
                </label>
                <input
                  id="amount"
                  inputMode="decimal"
                  className={inputCls}
                  value={input.amount}
                  onChange={(e) => update("amount", e.target.value)}
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="currency" className={labelCls}>
                  {t.currency}
                </label>
                <select
                  id="currency"
                  className={inputCls}
                  value={input.currency}
                  onChange={(e) => update("currency", e.target.value)}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c} value={c} className="bg-white text-ink">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="paymentTerms" className={labelCls}>
                {t.paymentTerms}
              </label>
              <select
                id="paymentTerms"
                className={inputCls}
                value={input.paymentTerms}
                onChange={(e) => update("paymentTerms", e.target.value as PaymentTerms)}
              >
                <option value="split" className="bg-white text-ink">
                  {t.terms.split}
                </option>
                <option value="delivery" className="bg-white text-ink">
                  {t.terms.delivery}
                </option>
                <option value="monthly" className="bg-white text-ink">
                  {t.terms.monthly}
                </option>
              </select>
            </div>
          </div>
        </fieldset>

        <p className="text-xs text-ink-faint">{t.savedNote}</p>
      </form>

      {/* Preview */}
      <div className="lg:col-span-7">
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-lg border border-rule bg-white p-1">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setPreviewLocale(l.code)}
                className={
                  "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 " +
                  (previewLocale === l.code
                    ? "bg-ink text-paper"
                    : "text-ink-faint hover:text-ink")
                }
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copy}
              className="min-h-[38px] rounded-full border border-rule bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:text-ink"
            >
              {copied ? t.copied : t.copy}
            </button>
            <button
              type="button"
              onClick={print}
              className="min-h-[38px] rounded-full border border-rule bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:text-ink"
            >
              {t.print}
            </button>
            <button
              type="button"
              onClick={download}
              className="min-h-[38px] rounded-full border border-rule bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:text-ink"
            >
              {t.download}
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saveState === "saving"}
              className="min-h-[38px] rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors duration-150 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saveState === "saving"
                ? acc.saving
                : saveState === "saved"
                  ? acc.saved
                  : acc.save}
            </button>
            <button
              type="button"
              onClick={reset}
              className="min-h-[38px] rounded-full border border-transparent px-3 py-2 text-xs font-medium text-ink-faint transition-colors duration-150 hover:text-ink"
            >
              {t.reset}
            </button>
          </div>
        </div>

        <div className="no-print mb-4 min-h-[20px] text-xs">
          {saveState === "saved" && (
            <span className="inline-flex items-center gap-2 text-emerald-700">
              {acc.saved}
              {isSignedIn && (
                <Link
                  href={`/${locale}/dashboard`}
                  className="font-medium underline underline-offset-2 hover:text-ink"
                >
                  {acc.backToAccount}
                </Link>
              )}
            </span>
          )}
          {saveState === "error" && (
            <span role="alert" className="text-red-700">
              {acc.saveError}
            </span>
          )}
          {saveState === "auth" && (
            <span className="text-ink-soft">
              {acc.loginToSave}{" "}
              <Link
                href={`/${locale}/login`}
                className="font-medium text-accent underline underline-offset-2"
              >
                {acc.login}
              </Link>
            </span>
          )}
          {saveState === "limit" && (
            <span className="text-ink-soft">
              {acc.planLimit}{" "}
              <Link
                href={`/${locale}#pro`}
                className="font-medium text-accent underline underline-offset-2"
              >
                {acc.seePro}
              </Link>
            </span>
          )}
        </div>

        {ready ? (
          <div
            id="contract-print"
            className="paper max-h-[75vh] overflow-auto rounded-2xl border border-rule bg-white p-8 text-ink shadow-[0_24px_60px_-32px_rgba(11,11,12,0.35)] sm:p-10"
          >
            <h2 className="text-center text-xl font-semibold tracking-wide">
              {doc.title}
            </h2>
            <p className="mt-1 text-center text-xs text-ink-faint">
              № {doc.number} — {doc.dateLabel}: {doc.date}
            </p>

            <div className="mt-7 space-y-5">
              {doc.sections.map((s) => (
                <section key={s.heading}>
                  <h3 className="text-sm font-bold">{s.heading}</h3>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mt-1 text-sm leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8 text-sm">
              <div className="border-t border-ink pt-1">
                {doc.signatures.left}
                <br />
                {doc.signatureLabel}: ____________
              </div>
              <div className="border-t border-ink pt-1">
                {doc.signatures.right}
                <br />
                {doc.signatureLabel}: ____________
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[420px] animate-pulse rounded-2xl border border-rule bg-white" />
        )}
      </div>
    </div>
  );
}

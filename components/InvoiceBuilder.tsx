"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  buildInvoice,
  invoiceNumber,
  invoiceToHtml,
  invoiceToText,
  todayIso,
  type InvoiceInput,
  type InvoiceStatus,
} from "@/lib/invoice";
import { getDict, type Locale } from "@/lib/i18n";
import type { PackPrefill } from "@/lib/pack";

const LANGS: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "kk", label: "KK" },
];

const CURRENCIES = ["USD", "EUR", "GBP", "KZT", "RUB"];

const inputCls =
  "w-full min-w-0 rounded-lg border border-rule bg-white px-3 py-2 text-sm text-ink placeholder-ink-faint/70 outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20";
const labelCls = "mb-1.5 block text-xs font-medium text-ink-soft";

type InitialInvoice = {
  id: string;
  locale: Locale;
  input: InvoiceInput;
};

type SaveState = "idle" | "saving" | "saved" | "error" | "auth" | "limit";

function sampleInvoice(locale: Locale): InvoiceInput {
  const s = getDict(locale).builder.sample;
  return {
    number: invoiceNumber(),
    issueDate: todayIso(0),
    dueDate: todayIso(14),
    currency: "USD",
    status: "draft",
    freelancerName: s.freelancerName,
    freelancerDetails: "",
    clientName: s.clientName,
    clientDetails: "",
    paymentDetails: "",
    notes: "",
    items: [{ description: s.service, qty: "1", price: "1500" }],
  };
}

export default function InvoiceBuilder({
  locale,
  isSignedIn = false,
  initial = null,
  prefill = null,
}: {
  locale: Locale;
  isSignedIn?: boolean;
  initial?: InitialInvoice | null;
  prefill?: PackPrefill | null;
}) {
  const t = getDict(locale).invoice;
  const acc = getDict(locale).account;

  const [input, setInput] = useState<InvoiceInput>(() => {
    const base = initial ? { ...sampleInvoice(locale), ...initial.input } : sampleInvoice(locale);
    if (prefill) {
      const items = prefill.service
        ? [{ description: prefill.service, qty: "1", price: prefill.amount || "" }]
        : base.items;
      return {
        ...base,
        ...(prefill.freelancerName ? { freelancerName: prefill.freelancerName } : {}),
        ...(prefill.freelancerDetails ? { freelancerDetails: prefill.freelancerDetails } : {}),
        ...(prefill.clientName ? { clientName: prefill.clientName } : {}),
        ...(prefill.clientDetails ? { clientDetails: prefill.clientDetails } : {}),
        ...(prefill.currency ? { currency: prefill.currency } : {}),
        items,
      };
    }
    return base;
  });
  const [previewLocale, setPreviewLocale] = useState<Locale>(
    initial?.locale ?? locale
  );
  const [copied, setCopied] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(initial?.id ?? null);
  const [saveState, setSaveState] = useState<SaveState>("idle");

  const doc = useMemo(
    () => buildInvoice(previewLocale, input),
    [previewLocale, input]
  );

  function update<K extends keyof InvoiceInput>(key: K, value: InvoiceInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
    if (saveState === "saved" || saveState === "error" || saveState === "limit") setSaveState("idle");
  }

  function updateItem(index: number, key: "description" | "qty" | "price", value: string) {
    setInput((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      ),
    }));
    if (saveState === "saved" || saveState === "error") setSaveState("idle");
  }

  function addItem() {
    setInput((prev) => ({
      ...prev,
      items: [...prev.items, { description: "", qty: "1", price: "" }],
    }));
    if (saveState === "saved" || saveState === "error") setSaveState("idle");
  }

  function removeItem(index: number) {
    setInput((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
    if (saveState === "saved" || saveState === "error") setSaveState("idle");
  }

  function download() {
    const blob = new Blob([invoiceToHtml(doc)], {
      type: "text/html;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${previewLocale}-${doc.number}.html`;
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
      await navigator.clipboard.writeText(invoiceToText(doc));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard may be unavailable
    }
  }

  function reset() {
    setInput(sampleInvoice(locale));
    setSaveState("idle");
  }

  async function save() {
    if (!isSignedIn && !savedId) {
      setSaveState("auth");
      return;
    }
    setSaveState("saving");
    try {
      const url = savedId ? `/api/invoices/${savedId}` : "/api/invoices";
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
        invoice?: { id?: string };
      };
      if (data.invoice?.id) setSavedId(data.invoice.id);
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
              <label htmlFor="invFreelancerName" className={labelCls}>
                {t.freelancerName}
              </label>
              <input
                id="invFreelancerName"
                className={inputCls}
                value={input.freelancerName}
                onChange={(e) => update("freelancerName", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="invFreelancerDetails" className={labelCls}>
                {t.freelancerDetails}
              </label>
              <input
                id="invFreelancerDetails"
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
              <label htmlFor="invClientName" className={labelCls}>
                {t.clientName}
              </label>
              <input
                id="invClientName"
                className={inputCls}
                value={input.clientName}
                onChange={(e) => update("clientName", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="invClientDetails" className={labelCls}>
                {t.clientDetails}
              </label>
              <input
                id="invClientDetails"
                className={inputCls}
                placeholder={t.clientDetailsPh}
                value={input.clientDetails}
                onChange={(e) => update("clientDetails", e.target.value)}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupInvoice}
          </legend>
          <div className="mt-3 space-y-4">
            <div>
              <label htmlFor="invNumber" className={labelCls}>
                {t.number}
              </label>
              <input
                id="invNumber"
                className={inputCls}
                value={input.number}
                onChange={(e) => update("number", e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="min-w-0">
                <label htmlFor="invIssue" className={labelCls}>
                  {t.issueDate}
                </label>
                <input
                  id="invIssue"
                  type="date"
                  className={inputCls}
                  value={input.issueDate}
                  onChange={(e) => update("issueDate", e.target.value)}
                />
              </div>
              <div className="min-w-0">
                <label htmlFor="invDue" className={labelCls}>
                  {t.dueDate}
                </label>
                <input
                  id="invDue"
                  type="date"
                  className={inputCls}
                  value={input.dueDate}
                  onChange={(e) => update("dueDate", e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="min-w-0">
                <label htmlFor="invCurrency" className={labelCls}>
                  {t.currency}
                </label>
                <select
                  id="invCurrency"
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
              <div className="min-w-0">
                <label htmlFor="invStatus" className={labelCls}>
                  {t.status}
                </label>
                <select
                  id="invStatus"
                  className={inputCls}
                  value={input.status}
                  onChange={(e) => update("status", e.target.value as InvoiceStatus)}
                >
                  <option value="draft" className="bg-white text-ink">
                    {t.statusDraft}
                  </option>
                  <option value="sent" className="bg-white text-ink">
                    {t.statusSent}
                  </option>
                  <option value="paid" className="bg-white text-ink">
                    {t.statusPaid}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupItems}
          </legend>
          <div className="mt-3 space-y-4">
            {input.items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-rule bg-paper-deep/50 p-3"
              >
                <div>
                  <label htmlFor={`invDesc${i}`} className={labelCls}>
                    {t.itemDesc}
                  </label>
                  <input
                    id={`invDesc${i}`}
                    className={inputCls}
                    placeholder={t.itemDescPh}
                    value={item.description}
                    onChange={(e) => updateItem(i, "description", e.target.value)}
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1.2fr_auto] sm:items-end">
                  <div className="min-w-0">
                    <label htmlFor={`invQty${i}`} className={labelCls}>
                      {t.qty}
                    </label>
                    <input
                      id={`invQty${i}`}
                      inputMode="decimal"
                      className={inputCls}
                      value={item.qty}
                      onChange={(e) => updateItem(i, "qty", e.target.value)}
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor={`invPrice${i}`} className={labelCls}>
                      {t.price}
                    </label>
                    <input
                      id={`invPrice${i}`}
                      inputMode="decimal"
                      className={inputCls}
                      value={item.price}
                      onChange={(e) => updateItem(i, "price", e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(i)}
                    disabled={input.items.length <= 1}
                    className="col-span-2 min-h-[38px] justify-self-start rounded-full border border-transparent px-3 py-2 text-xs font-medium text-ink-faint transition-colors duration-150 hover:text-red-700 disabled:opacity-40 sm:col-span-1 sm:mb-0.5 sm:justify-self-auto"
                  >
                    {t.removeItem}
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addItem}
              className="min-h-[38px] rounded-full border border-rule bg-white px-4 py-2 text-xs font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:text-ink"
            >
              + {t.addItem}
            </button>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.paymentDetails}
          </legend>
          <div className="mt-3 space-y-4">
            <div>
              <label htmlFor="invPayment" className={labelCls}>
                {t.paymentDetails}
              </label>
              <textarea
                id="invPayment"
                rows={2}
                className={inputCls}
                placeholder={t.paymentDetailsPh}
                value={input.paymentDetails}
                onChange={(e) => update("paymentDetails", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="invNotes" className={labelCls}>
                {t.notes}
              </label>
              <textarea
                id="invNotes"
                rows={2}
                className={inputCls}
                placeholder={t.notesPh}
                value={input.notes}
                onChange={(e) => update("notes", e.target.value)}
              />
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

        <div
          id="contract-print"
          className="max-h-[75vh] overflow-auto rounded-2xl border border-rule bg-white p-7 text-ink shadow-[0_24px_60px_-32px_rgba(11,11,12,0.35)] sm:p-9"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-5">
            <div>
              <h2 className="text-2xl font-semibold tracking-[0.06em]">
                {doc.title}
              </h2>
              <p className="mt-1 text-sm text-ink-soft">№ {doc.number}</p>
            </div>
            <div className="text-right text-xs leading-6 text-ink-soft">
              <div>
                {doc.issueLabel}: {doc.issueDate}
              </div>
              <div>
                {doc.dueLabel}: {doc.dueDate}
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                {doc.fromLabel}
              </div>
              <div className="mt-1 text-sm font-medium">{doc.fromName}</div>
              {doc.fromDetails && (
                <div className="text-xs leading-5 text-ink-soft">
                  {doc.fromDetails}
                </div>
              )}
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                {doc.toLabel}
              </div>
              <div className="mt-1 text-sm font-medium">{doc.toName}</div>
              {doc.toDetails && (
                <div className="text-xs leading-5 text-ink-soft">
                  {doc.toDetails}
                </div>
              )}
            </div>
          </div>

          <table className="mt-6 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-ink text-left text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                <th className="py-2 pr-2 font-semibold">{doc.tableDesc}</th>
                <th className="py-2 px-2 text-right font-semibold">
                  {doc.tableQty}
                </th>
                <th className="py-2 px-2 text-right font-semibold">
                  {doc.tablePrice}
                </th>
                <th className="py-2 pl-2 text-right font-semibold">
                  {doc.tableAmount}
                </th>
              </tr>
            </thead>
            <tbody>
              {doc.rows.map((row, i) => (
                <tr key={i} className="border-b border-rule align-top">
                  <td className="py-2.5 pr-2">{row.description}</td>
                  <td className="whitespace-nowrap py-2.5 px-2 text-right">
                    {row.qty}
                  </td>
                  <td className="whitespace-nowrap py-2.5 px-2 text-right">
                    {row.price}
                  </td>
                  <td className="whitespace-nowrap py-2.5 pl-2 text-right font-medium">
                    {row.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex justify-end gap-6 text-base font-semibold">
            <span>{doc.totalLabel}</span>
            <span>{doc.total}</span>
          </div>

          {doc.paymentDetails && (
            <div className="mt-6">
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                {doc.paymentLabel}
              </div>
              <p className="mt-1 whitespace-pre-line text-sm leading-6 text-ink-soft">
                {doc.paymentDetails}
              </p>
            </div>
          )}

          {doc.notes && (
            <div className="mt-4">
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                {doc.notesLabel}
              </div>
              <p className="mt-1 whitespace-pre-line text-sm leading-6 text-ink-soft">
                {doc.notes}
              </p>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-end justify-between gap-4 text-xs text-ink-faint">
            <div className="border-t border-ink pt-1 text-ink">
              {doc.signatureName} — {doc.signatureLabel}: ____________
            </div>
            <div>{doc.footer}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

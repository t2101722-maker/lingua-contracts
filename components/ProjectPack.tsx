"use client";

import { useState } from "react";
import Link from "next/link";
import { getDict, type Locale } from "@/lib/i18n";

const CURRENCIES = ["USD", "EUR", "GBP", "KZT", "RUB"];

const inputCls =
  "w-full min-w-0 rounded-lg border border-rule bg-white px-3 py-2 text-sm text-ink placeholder-ink-faint/70 outline-none transition-colors duration-150 focus:border-accent focus:ring-2 focus:ring-accent/20";
const labelCls = "mb-1.5 block text-xs font-medium text-ink-soft";

type Data = {
  freelancerName: string;
  freelancerDetails: string;
  clientName: string;
  clientCountry: string;
  clientDetails: string;
  service: string;
  amount: string;
  currency: string;
  startDate: string;
  deadline: string;
  governingLaw: string;
  paymentTerms: string;
};

const empty: Data = {
  freelancerName: "",
  freelancerDetails: "",
  clientName: "",
  clientCountry: "",
  clientDetails: "",
  service: "",
  amount: "",
  currency: "USD",
  startDate: "",
  deadline: "",
  governingLaw: "",
  paymentTerms: "split",
};

function isoPlus(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const ACT_LABELS: Record<Locale, Record<string, string>> = {
  en: {
    title: "ACCEPTANCE ACT",
    no: "No.",
    date: "Date",
    parties: "Parties",
    contractor: "Contractor",
    client: "Client",
    subject: "Subject of work",
    amount: "Amount",
    period: "Work period",
    statement:
      "The Contractor has completed the work in full and on time. The Client has accepted the work without remarks. This Act is the basis for payment.",
    sigContractor: "Contractor signature",
    sigClient: "Client signature",
  },
  ru: {
    title: "АКТ ПРИЁМА-ПЕРЕДАЧИ РАБОТ",
    no: "№",
    date: "Дата",
    parties: "Стороны",
    contractor: "Исполнитель",
    client: "Заказчик",
    subject: "Предмет работ",
    amount: "Сумма",
    period: "Период работ",
    statement:
      "Исполнитель выполнил работы в полном объёме и в срок. Заказчик принял работы без замечаний. Настоящий акт является основанием для оплаты.",
    sigContractor: "Подпись исполнителя",
    sigClient: "Подпись заказчика",
  },
  kk: {
    title: "ЖҰМЫСТЫ ҚАБЫЛДАУ-ТАПСЫРУ АКТІСІ",
    no: "№",
    date: "Күні",
    parties: "Тараптар",
    contractor: "Орындаушы",
    client: "Тапсырыс беруші",
    subject: "Жұмыс пәні",
    amount: "Сомасы",
    period: "Жұмыс кезеңі",
    statement:
      "Орындаушы жұмыстарды толық көлемде және мерзімінде орындады. Тапсырыс беруші жұмыстарды ескертулерсіз қабылдады. Бұл акт төлемнің негізі болып табылады.",
    sigContractor: "Орындаушының қолы",
    sigClient: "Тапсырыс берушінің қолы",
  },
};

function buildActHtml(locale: Locale, data: Data): string {
  const L = ACT_LABELS[locale] ?? ACT_LABELS.ru;
  const today = new Date().toLocaleDateString(
    locale === "kk" ? "kk-KZ" : locale === "ru" ? "ru-RU" : "en-US"
  );
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><title>${L.title}</title>
<style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:40px auto;padding:0 24px;color:#111;line-height:1.6}h1{text-align:center;font-size:20px;letter-spacing:.05em}table{width:100%;border-collapse:collapse;margin:16px 0}td,th{padding:6px 0;vertical-align:top}th{text-align:left;width:160px;font-weight:600;color:#555}.sig{margin-top:60px;display:grid;grid-template-columns:1fr 1fr;gap:40px}.sig div{border-top:1px solid #111;padding-top:6px;font-size:12px;color:#555}</style></head><body>
<h1>${L.title}</h1>
<p style="text-align:center;color:#555">${L.no} LC-${Date.now().toString().slice(-6)} — ${L.date}: ${today}</p>
<h3>${L.parties}</h3>
<table><tr><th>${L.contractor}</th><td>${escapeHtml(data.freelancerName || "—")}${data.freelancerDetails ? " — " + escapeHtml(data.freelancerDetails) : ""}</td></tr>
<tr><th>${L.client}</th><td>${escapeHtml(data.clientName || "—")}${data.clientCountry ? " — " + escapeHtml(data.clientCountry) : ""}</td></tr></table>
<h3>${L.subject}</h3>
<p>${escapeHtml(data.service || "—")}</p>
<table><tr><th>${L.amount}</th><td>${escapeHtml(data.amount || "—")} ${escapeHtml(data.currency)}</td></tr>
<tr><th>${L.period}</th><td>${escapeHtml(data.startDate || "—")} — ${escapeHtml(data.deadline || "—")}</td></tr></table>
<p>${L.statement}</p>
<div class="sig"><div>${L.sigContractor}: ____________</div><div>${L.sigClient}: ____________</div></div>
</body></html>`;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildQuery(data: Data): string {
  const p = new URLSearchParams();
  p.set("pack", "1");
  if (data.freelancerName) p.set("fn", data.freelancerName);
  if (data.freelancerDetails) p.set("fd", data.freelancerDetails);
  if (data.clientName) p.set("cn", data.clientName);
  if (data.clientCountry) p.set("cc", data.clientCountry);
  if (data.clientDetails) p.set("cd", data.clientDetails);
  if (data.service) p.set("sv", data.service);
  if (data.amount) p.set("am", data.amount);
  if (data.currency) p.set("cur", data.currency);
  if (data.startDate) p.set("sd", data.startDate);
  if (data.deadline) p.set("dl", data.deadline);
  if (data.governingLaw) p.set("law", data.governingLaw);
  if (data.paymentTerms) p.set("pt", data.paymentTerms);
  return p.toString();
}

export default function ProjectPack({ locale }: { locale: Locale }) {
  const t = getDict(locale).builder;
  const inv = getDict(locale).invoice;
  const [data, setData] = useState<Data>({ ...empty, startDate: isoPlus(0), deadline: isoPlus(14) });
  const [status, setStatus] = useState("");

  function update<K extends keyof Data>(key: K, value: Data[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    setStatus("");
  }

  function downloadAct() {
    const html = buildActHtml(locale, data);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `acceptance-act-${locale}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatus("ok");
  }

  const q = buildQuery(data);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupYou}
          </legend>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelCls}>{t.freelancerName}</label>
              <input className={inputCls} value={data.freelancerName} onChange={(e) => update("freelancerName", e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{t.freelancerDetails}</label>
              <input className={inputCls} value={data.freelancerDetails} onChange={(e) => update("freelancerDetails", e.target.value)} />
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
          <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t.groupClient}
          </legend>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelCls}>{t.clientName}</label>
              <input className={inputCls} value={data.clientName} onChange={(e) => update("clientName", e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{t.clientCountry}</label>
              <input className={inputCls} value={data.clientCountry} onChange={(e) => update("clientCountry", e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{inv.clientDetails}</label>
              <input className={inputCls} placeholder={inv.clientDetailsPh} value={data.clientDetails} onChange={(e) => update("clientDetails", e.target.value)} />
            </div>
          </div>
        </fieldset>
      </div>

      <fieldset className="rounded-2xl border border-rule bg-white p-5 sm:p-6">
        <legend className="px-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
          {t.groupDeal}
        </legend>
        <div className="mt-3 space-y-4">
          <div>
            <label className={labelCls}>{t.service}</label>
            <textarea rows={3} className={inputCls} placeholder={t.servicePh} value={data.service} onChange={(e) => update("service", e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <label className={labelCls}>{t.amount}</label>
              <input inputMode="decimal" className={inputCls} value={data.amount} onChange={(e) => update("amount", e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{t.currency}</label>
              <select className={inputCls} value={data.currency} onChange={(e) => update("currency", e.target.value)}>
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>{t.startDate}</label>
              <input type="date" className={inputCls} value={data.startDate} onChange={(e) => update("startDate", e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{t.deadline}</label>
              <input type="date" className={inputCls} value={data.deadline} onChange={(e) => update("deadline", e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelCls}>{t.governingLaw}</label>
            <input className={inputCls} placeholder={t.lawPh} value={data.governingLaw} onChange={(e) => update("governingLaw", e.target.value)} />
          </div>
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href={`/${locale}/builder?${q}`}
          className="flex flex-col items-center justify-center rounded-2xl border border-rule bg-white p-6 text-center transition-all duration-200 hover:border-ink/20 hover:shadow-[0_20px_40px_-28px_rgba(11,11,12,0.35)]"
        >
          <span className="text-base font-semibold text-ink">{t.title}</span>
          <span className="mt-1 text-xs text-ink-soft">{locale === "ru" ? "Открыть конструктор контракта" : locale === "kk" ? "Келісім конструкторын ашу" : "Open contract builder"}</span>
        </Link>
        <Link
          href={`/${locale}/invoices?${q}`}
          className="flex flex-col items-center justify-center rounded-2xl border border-rule bg-white p-6 text-center transition-all duration-200 hover:border-ink/20 hover:shadow-[0_20px_40px_-28px_rgba(11,11,12,0.35)]"
        >
          <span className="text-base font-semibold text-ink">{inv.title}</span>
          <span className="mt-1 text-xs text-ink-soft">{locale === "ru" ? "Открыть конструктор счёта" : locale === "kk" ? "Есептік конструкторын ашу" : "Open invoice builder"}</span>
        </Link>
        <button
          type="button"
          onClick={downloadAct}
          className="flex flex-col items-center justify-center rounded-2xl border border-rule bg-white p-6 text-center transition-all duration-200 hover:border-ink/20 hover:shadow-[0_20px_40px_-28px_rgba(11,11,12,0.35)]"
        >
          <span className="text-base font-semibold text-ink">
            {locale === "ru" ? "Акт приёма-передачи" : locale === "kk" ? "Қабылдау-тапсыру актісі" : "Acceptance act"}
          </span>
          <span className="mt-1 text-xs text-ink-soft">
            {locale === "ru" ? "Скачать HTML-акт" : locale === "kk" ? "HTML актіні жүктеп алу" : "Download HTML act"}
          </span>
        </button>
      </div>

      {status === "ok" && (
        <p className="text-sm text-emerald-700">
          {locale === "ru" ? "Акт скачан." : locale === "kk" ? "Акт жүктелді." : "Act downloaded."}
        </p>
      )}

      <p className="text-xs text-ink-faint">
        {locale === "ru"
          ? "Заполните данные один раз — конструкторы контракта и счёта откроются с уже заполненными полями. Акт скачивается сразу."
          : locale === "kk"
            ? "Деректерді бір рет толтырыңыз — келісім мен есептік конструкторлары өрістері толтырылған күйде ашылады. Акт бірден жүктеледі."
            : "Fill the data once — the contract and invoice builders open with fields already filled. The act downloads immediately."}
      </p>
    </div>
  );
}
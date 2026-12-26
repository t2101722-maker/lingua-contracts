import type { ContractInput, PaymentTerms } from "./contract";
import type { InvoiceInput, InvoiceItem, InvoiceStatus } from "./invoice";
import { isLocale, type Locale } from "./i18n";

export const CURRENCIES = ["USD", "EUR", "GBP", "KZT", "RUB"];
export const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function clean(value: unknown, max = 200): string {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

export function cleanLocale(value: unknown): Locale {
  return typeof value === "string" && isLocale(value) ? value : "ru";
}

function cleanCurrency(value: unknown): string {
  const c = typeof value === "string" ? value.toUpperCase() : "";
  return CURRENCIES.includes(c) ? c : "USD";
}

function cleanIsoDate(value: unknown): string {
  const s = clean(value, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : "";
}

export function cleanContractInput(raw: unknown): ContractInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const termValues: PaymentTerms[] = ["split", "delivery", "monthly"];
  const paymentTerms = termValues.includes(r.paymentTerms as PaymentTerms)
    ? (r.paymentTerms as PaymentTerms)
    : "split";

  const input: ContractInput = {
    freelancerName: clean(r.freelancerName, 150),
    freelancerDetails: clean(r.freelancerDetails, 300),
    clientName: clean(r.clientName, 150),
    clientCountry: clean(r.clientCountry, 100),
    service: clean(r.service, 1000),
    amount: clean(r.amount, 40),
    currency: cleanCurrency(r.currency),
    startDate: cleanIsoDate(r.startDate),
    deadline: cleanIsoDate(r.deadline),
    paymentTerms,
    governingLaw: clean(r.governingLaw, 150),
  };

  if (!input.clientName && !input.service) return null;
  return input;
}

export function cleanInvoiceInput(raw: unknown): InvoiceInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const statusValues: InvoiceStatus[] = ["draft", "sent", "paid"];
  const status = statusValues.includes(r.status as InvoiceStatus)
    ? (r.status as InvoiceStatus)
    : "draft";

  const rawItems = Array.isArray(r.items) ? r.items.slice(0, 30) : [];
  const items: InvoiceItem[] = rawItems.map((rawItem) => {
    const it = (rawItem && typeof rawItem === "object" ? rawItem : {}) as Record<
      string,
      unknown
    >;
    return {
      description: clean(it.description, 300),
      qty: clean(it.qty, 20),
      price: clean(it.price, 20),
    };
  });

  const input: InvoiceInput = {
    number: clean(r.number, 40),
    issueDate: cleanIsoDate(r.issueDate),
    dueDate: cleanIsoDate(r.dueDate),
    currency: cleanCurrency(r.currency),
    status,
    freelancerName: clean(r.freelancerName, 150),
    freelancerDetails: clean(r.freelancerDetails, 300),
    clientName: clean(r.clientName, 150),
    clientDetails: clean(r.clientDetails, 300),
    paymentDetails: clean(r.paymentDetails, 600),
    notes: clean(r.notes, 600),
    items,
  };

  if (!input.clientName && items.every((it) => !it.description)) return null;
  return input;
}

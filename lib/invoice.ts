import type { Locale } from "./i18n";

export type InvoiceStatus = "draft" | "sent" | "paid";

export type InvoiceItem = {
  description: string;
  qty: string;
  price: string;
};

export type InvoiceInput = {
  number: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  status: InvoiceStatus;
  freelancerName: string;
  freelancerDetails: string;
  clientName: string;
  clientDetails: string;
  paymentDetails: string;
  notes: string;
  items: InvoiceItem[];
};

export type InvoiceRow = {
  description: string;
  qty: string;
  price: string;
  amount: string;
};

export type InvoiceDoc = {
  title: string;
  number: string;
  issueLabel: string;
  issueDate: string;
  dueLabel: string;
  dueDate: string;
  fromLabel: string;
  toLabel: string;
  fromName: string;
  fromDetails: string;
  toName: string;
  toDetails: string;
  tableDesc: string;
  tableQty: string;
  tablePrice: string;
  tableAmount: string;
  rows: InvoiceRow[];
  totalLabel: string;
  total: string;
  statusLabel: string;
  statusText: string;
  notesLabel: string;
  notes: string;
  paymentLabel: string;
  paymentDetails: string;
  signatureLabel: string;
  signatureName: string;
  footer: string;
};

export function parseNum(value: string): number {
  const n = parseFloat(String(value).replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function invoiceTotal(input: InvoiceInput): number {
  return input.items.reduce(
    (sum, item) => sum + parseNum(item.qty) * parseNum(item.price),
    0
  );
}

function money(value: number, currency: string): string {
  const fixed = (Math.round(value * 100) / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${fixed} ${currency}`;
}

function formatDate(iso: string, locale: Locale): string {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return iso;
  const tag = locale === "kk" ? "kk-KZ" : locale === "ru" ? "ru-RU" : "en-US";
  try {
    return new Intl.DateTimeFormat(tag, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
  } catch {
    return iso;
  }
}

export function todayIso(plusDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + plusDays);
  return d.toISOString().slice(0, 10);
}

export function invoiceNumber(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `INV-${y}${m}${d}`;
}

export function buildInvoice(
  locale: Locale,
  input: InvoiceInput,
  now: Date = new Date()
): InvoiceDoc {
  const statusMap: Record<Locale, Record<InvoiceStatus, string>> = {
    en: { draft: "Draft", sent: "Sent", paid: "Paid" },
    ru: { draft: "Черновик", sent: "Отправлен", paid: "Оплачен" },
    kk: { draft: "Жоба", sent: "Жіберілді", paid: "Төленді" },
  };

  const labels: Record<
    Locale,
    {
      title: string;
      issue: string;
      due: string;
      from: string;
      to: string;
      desc: string;
      qty: string;
      price: string;
      amount: string;
      total: string;
      status: string;
      notes: string;
      payment: string;
      signature: string;
      footer: string;
    }
  > = {
    en: {
      title: "INVOICE",
      issue: "Issue date",
      due: "Due date",
      from: "From",
      to: "Bill to",
      desc: "Description",
      qty: "Qty",
      price: "Unit price",
      amount: "Amount",
      total: "Total due",
      status: "Status",
      notes: "Notes",
      payment: "Payment details",
      signature: "Signature",
      footer: "Thank you for your business!",
    },
    ru: {
      title: "СЧЁТ НА ОПЛАТУ",
      issue: "Дата счёта",
      due: "Оплатить до",
      from: "Исполнитель",
      to: "Плательщик",
      desc: "Описание",
      qty: "Кол-во",
      price: "Цена",
      amount: "Сумма",
      total: "Итого к оплате",
      status: "Статус",
      notes: "Примечания",
      payment: "Реквизиты для оплаты",
      signature: "Подпись",
      footer: "Спасибо за сотрудничество!",
    },
    kk: {
      title: "ШОТ-ФАКТУРА",
      issue: "Шот күні",
      due: "Төлеу мерзімі",
      from: "Орындаушы",
      to: "Төлеуші",
      desc: "Сипаттама",
      qty: "Саны",
      price: "Бағасы",
      amount: "Сомасы",
      total: "Төленуге тиіс",
      status: "Мәртебесі",
      notes: "Ескертпелер",
      payment: "Төлем деректемелері",
      signature: "Қолтаңба",
      footer: "Ынтымақтастығыңызға рахмет!",
    },
  };

  const l = labels[locale];
  const currency = input.currency || "USD";
  const number = input.number.trim() || invoiceNumber(now);

  const rows: InvoiceRow[] = input.items.map((item) => ({
    description: item.description.trim() || "—",
    qty: item.qty.trim() || "1",
    price: money(parseNum(item.price), currency),
    amount: money(parseNum(item.qty) * parseNum(item.price), currency),
  }));

  return {
    title: l.title,
    number,
    issueLabel: l.issue,
    issueDate: formatDate(input.issueDate, locale),
    dueLabel: l.due,
    dueDate: formatDate(input.dueDate, locale),
    fromLabel: l.from,
    toLabel: l.to,
    fromName: input.freelancerName.trim() || "—",
    fromDetails: input.freelancerDetails.trim(),
    toName: input.clientName.trim() || "—",
    toDetails: input.clientDetails.trim(),
    tableDesc: l.desc,
    tableQty: l.qty,
    tablePrice: l.price,
    tableAmount: l.amount,
    rows,
    totalLabel: l.total,
    total: money(invoiceTotal(input), currency),
    statusLabel: l.status,
    statusText: statusMap[locale][input.status] ?? statusMap[locale].draft,
    notesLabel: l.notes,
    notes: input.notes.trim(),
    paymentLabel: l.payment,
    paymentDetails: input.paymentDetails.trim(),
    signatureLabel: l.signature,
    signatureName: input.freelancerName.trim() || "—",
    footer: l.footer,
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Standalone HTML file for the invoice (good for printing and PDF). */
export function invoiceToHtml(doc: InvoiceDoc): string {
  const rows = doc.rows
    .map(
      (r) =>
        `<tr><td>${escapeHtml(r.description)}</td><td class="num">${escapeHtml(
          r.qty
        )}</td><td class="num">${escapeHtml(r.price)}</td><td class="num">${escapeHtml(
          r.amount
        )}</td></tr>`
    )
    .join("\n");

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${escapeHtml(doc.title)} ${escapeHtml(doc.number)}</title>
<style>
  body { font-family: "Helvetica Neue", Arial, sans-serif; color: #111; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.5; }
  h1 { font-size: 24px; letter-spacing: 1px; margin: 0; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; }
  .meta { text-align: right; font-size: 13px; color: #333; }
  .parties { display: flex; gap: 32px; margin-bottom: 24px; }
  .parties div { flex: 1; }
  .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #777; margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; }
  th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #777; border-bottom: 1px solid #111; padding: 6px 4px; }
  td { border-bottom: 1px solid #ddd; padding: 8px 4px; font-size: 14px; vertical-align: top; }
  .num { text-align: right; white-space: nowrap; }
  .total { display: flex; justify-content: flex-end; gap: 24px; margin-top: 16px; font-size: 16px; font-weight: bold; }
  .block { margin-top: 26px; font-size: 13px; }
  .sign { margin-top: 44px; border-top: 1px solid #111; width: 240px; padding-top: 6px; font-size: 13px; }
  .footer { margin-top: 32px; font-size: 12px; color: #777; }
</style>
</head>
<body>
<div class="top">
  <div>
    <h1>${escapeHtml(doc.title)}</h1>
    <div>№ ${escapeHtml(doc.number)}</div>
  </div>
  <div class="meta">
    <div>${escapeHtml(doc.issueLabel)}: ${escapeHtml(doc.issueDate)}</div>
    <div>${escapeHtml(doc.dueLabel)}: ${escapeHtml(doc.dueDate)}</div>
    <div>${escapeHtml(doc.statusLabel)}: ${escapeHtml(doc.statusText)}</div>
  </div>
</div>
<div class="parties">
  <div>
    <div class="label">${escapeHtml(doc.fromLabel)}</div>
    <div>${escapeHtml(doc.fromName)}</div>
    ${doc.fromDetails ? `<div>${escapeHtml(doc.fromDetails)}</div>` : ""}
  </div>
  <div>
    <div class="label">${escapeHtml(doc.toLabel)}</div>
    <div>${escapeHtml(doc.toName)}</div>
    ${doc.toDetails ? `<div>${escapeHtml(doc.toDetails)}</div>` : ""}
  </div>
</div>
<table>
  <thead>
    <tr><th>${escapeHtml(doc.tableDesc)}</th><th class="num">${escapeHtml(doc.tableQty)}</th><th class="num">${escapeHtml(doc.tablePrice)}</th><th class="num">${escapeHtml(doc.tableAmount)}</th></tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>
<div class="total"><span>${escapeHtml(doc.totalLabel)}</span><span>${escapeHtml(doc.total)}</span></div>
${
  doc.paymentDetails
    ? `<div class="block"><div class="label">${escapeHtml(doc.paymentLabel)}</div><div>${escapeHtml(doc.paymentDetails)}</div></div>`
    : ""
}
${
  doc.notes
    ? `<div class="block"><div class="label">${escapeHtml(doc.notesLabel)}</div><div>${escapeHtml(doc.notes)}</div></div>`
    : ""
}
<div class="sign">${escapeHtml(doc.signatureName)} — ${escapeHtml(doc.signatureLabel)}: ______________________</div>
<div class="footer">${escapeHtml(doc.footer)}</div>
</body>
</html>`;
}

/** Plain text version for the copy button. */
export function invoiceToText(doc: InvoiceDoc): string {
  const lines: string[] = [
    `${doc.title} № ${doc.number}`,
    `${doc.issueLabel}: ${doc.issueDate}`,
    `${doc.dueLabel}: ${doc.dueDate}`,
    `${doc.statusLabel}: ${doc.statusText}`,
    "",
    `${doc.fromLabel}: ${doc.fromName}${doc.fromDetails ? ", " + doc.fromDetails : ""}`,
    `${doc.toLabel}: ${doc.toName}${doc.toDetails ? ", " + doc.toDetails : ""}`,
    "",
  ];
  for (const r of doc.rows) {
    lines.push(`${r.description} — ${r.qty} × ${r.price} = ${r.amount}`);
  }
  lines.push("", `${doc.totalLabel}: ${doc.total}`, "");
  if (doc.paymentDetails) lines.push(`${doc.paymentLabel}: ${doc.paymentDetails}`);
  if (doc.notes) lines.push(`${doc.notesLabel}: ${doc.notes}`);
  lines.push(`${doc.signatureName} — ${doc.signatureLabel}: ______________`);
  lines.push(doc.footer);
  return lines.join("\n");
}

import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import InvoiceBuilder from "@/components/InvoiceBuilder";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, getDb } from "@/lib/db";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import type { InvoiceInput } from "@/lib/invoice";
import type { PackPrefill } from "@/lib/pack";
import { UUID_RE } from "@/lib/validate";

export const dynamic = "force-dynamic";

export default async function InvoicesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ invoice?: string; pack?: string; fn?: string; fd?: string; cn?: string; cd?: string; sv?: string; am?: string; cur?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  const user = await getCurrentUser();
  const sp = await searchParams;
  let initial: {
    id: string;
    locale: Locale;
    input: InvoiceInput;
  } | null = null;
  const prefill: PackPrefill | null = sp.pack
    ? {
        freelancerName: sp.fn,
        freelancerDetails: sp.fd,
        clientName: sp.cn,
        clientDetails: sp.cd,
        service: sp.sv,
        amount: sp.am,
        currency: sp.cur,
      }
    : null;

  if (user && typeof sp.invoice === "string" && UUID_RE.test(sp.invoice)) {
    try {
      await ensureSchema();
      const sql = getDb();
      const rows = (await sql`
        SELECT id::text AS id, locale, data
        FROM invoices
        WHERE id = ${sp.invoice} AND user_id = ${user.id}
        LIMIT 1
      `) as unknown as Array<{ id: string; locale: string; data: InvoiceInput }>;
      const row = rows[0];
      if (row) {
        initial = {
          id: row.id,
          locale: isLocale(row.locale) ? row.locale : locale,
          input: row.data,
        };
      }
    } catch {
      // start with an empty invoice if the database is not ready
    }
  }

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} base="/invoices" section="invoices" />
      <main className="relative overflow-hidden">
        <div
          className="glow-warm pointer-events-none absolute inset-x-0 top-0 h-64"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs locale={locale} current={d.invoice.title} />
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {d.invoice.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-7 text-ink-soft">
            {d.invoice.subtitle}
          </p>
          <div className="mt-9">
            <InvoiceBuilder
              locale={locale}
              isSignedIn={Boolean(user)}
              initial={initial}
              prefill={prefill}
            />
          </div>
        </div>
      </main>
      <Footer d={d} locale={locale} base="/invoices" />
    </div>
  );
}

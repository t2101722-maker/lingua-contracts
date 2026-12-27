import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import ContractBuilder from "@/components/ContractBuilder";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, getDb } from "@/lib/db";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import type { ContractInput } from "@/lib/contract";
import type { PackPrefill } from "@/lib/pack";
import { UUID_RE } from "@/lib/validate";

export const dynamic = "force-dynamic";

export default async function BuilderPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ contract?: string; pack?: string; fn?: string; fd?: string; cn?: string; cc?: string; sv?: string; am?: string; cur?: string; sd?: string; dl?: string; law?: string; pt?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  const user = await getCurrentUser();
  const sp = await searchParams;
  let initial: {
    id: string;
    locale: Locale;
    input: ContractInput;
  } | null = null;
  const prefill: PackPrefill | null = sp.pack
    ? {
        freelancerName: sp.fn,
        freelancerDetails: sp.fd,
        clientName: sp.cn,
        clientCountry: sp.cc,
        service: sp.sv,
        amount: sp.am,
        currency: sp.cur,
        startDate: sp.sd,
        deadline: sp.dl,
        governingLaw: sp.law,
        paymentTerms: sp.pt,
      }
    : null;

  if (user && typeof sp.contract === "string" && UUID_RE.test(sp.contract)) {
    try {
      await ensureSchema();
      const sql = getDb();
      const rows = (await sql`
        SELECT id::text AS id, locale, data
        FROM contracts
        WHERE id = ${sp.contract} AND user_id = ${user.id}
        LIMIT 1
      `) as unknown as Array<{ id: string; locale: string; data: ContractInput }>;
      const row = rows[0];
      if (row) {
        initial = {
          id: row.id,
          locale: isLocale(row.locale) ? row.locale : locale,
          input: row.data,
        };
      }
    } catch {
      // start with an empty contract if the database is not ready
    }
  }

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} base="/builder" section="builder" />
      <main className="relative overflow-hidden">
        <div
          className="glow-warm pointer-events-none absolute inset-x-0 top-0 h-64"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
          <Breadcrumbs locale={locale} current={d.builder.title} />
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {d.builder.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-7 text-ink-soft">
            {d.builder.subtitle}
          </p>
          <div className="mt-9">
            <ContractBuilder
              locale={locale}
              isSignedIn={Boolean(user)}
              initial={initial}
              prefill={prefill}
            />
          </div>
        </div>
      </main>
      <Footer d={d} locale={locale} base="/builder" />
    </div>
  );
}

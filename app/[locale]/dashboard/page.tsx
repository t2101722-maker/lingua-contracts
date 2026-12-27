import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import LogoutButton from "@/components/LogoutButton";
import DeleteButton from "@/components/DeleteButton";
import DeleteAccountButton from "@/components/DeleteAccountButton";
import SecurityPanel from "@/components/SecurityPanel";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, getDb } from "@/lib/db";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { FREE_LIMITS, isPro } from "@/lib/plans";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type ContractRow = {
  id: string;
  number: string;
  clientName: string;
  service: string;
  amount: string;
  currency: string;
  updatedAt: string;
};

type InvoiceRow = {
  id: string;
  number: string;
  clientName: string;
  total: string;
  currency: string;
  status: string;
  dueDate: string | null;
  updatedAt: string;
};

function dateTag(locale: Locale): string {
  return locale === "kk" ? "kk-KZ" : locale === "ru" ? "ru-RU" : "en-US";
}

function formatDay(value: string | null, locale: Locale): string {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  try {
    return new Intl.DateTimeFormat(dateTag(locale), {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(d);
  } catch {
    return "—";
  }
}

function formatMoney(value: string | number, currency: string): string {
  const n = Number(value);
  if (!Number.isFinite(n)) return `${value} ${currency}`;
  return `${n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`;
}

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const t = d.account;

  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/login`);

  let contracts: ContractRow[] = [];
  let invoices: InvoiceRow[] = [];
  let dbError = false;

  try {
    await ensureSchema();
    const sql = getDb();
    contracts = (await sql`
      SELECT id::text AS id, number, client_name AS "clientName", service,
             amount, currency, updated_at AS "updatedAt"
      FROM contracts
      WHERE user_id = ${user.id}
      ORDER BY updated_at DESC
      LIMIT 100
    `) as unknown as ContractRow[];
    invoices = (await sql`
      SELECT id::text AS id, number, client_name AS "clientName",
             total::text AS total, currency, status,
             due_date::text AS "dueDate", updated_at AS "updatedAt"
      FROM invoices
      WHERE user_id = ${user.id}
      ORDER BY updated_at DESC
      LIMIT 100
    `) as unknown as InvoiceRow[];
  } catch {
    dbError = true;
  }

  const pro = isPro(user.plan);
  // Free limits count all documents ever created, not only the saved ones.
  const contractsUsed = user.contractsCreated ?? 0;
  const invoicesUsed = user.invoicesCreated ?? 0;
  const limitReached =
    !pro &&
    (contractsUsed >= FREE_LIMITS.contracts ||
      invoicesUsed >= FREE_LIMITS.invoices);

  const statusLabel: Record<string, string> = {
    draft: t.statusDraft,
    sent: t.statusSent,
    paid: t.statusPaid,
  };

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} base="/dashboard" section="dashboard" />
      <main className="relative overflow-hidden">
        <div
          className="glow-warm pointer-events-none absolute inset-x-0 top-0 h-64"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Breadcrumbs locale={locale} current={t.dashboardTitle} />
              <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                {t.dashboardTitle}
              </h1>
              <p className="mt-2 text-base leading-7 text-ink-soft">
                {t.dashboardSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-rule bg-white px-3.5 py-1.5 text-xs text-ink-soft">
                {user.email}
              </span>
              <span className="inline-flex items-center rounded-full bg-accent-tint px-3.5 py-1.5 text-xs font-medium text-accent-deep">
                {t.planLabel}: {user.plan === "pro" ? "Pro" : t.planFree}
              </span>
              <LogoutButton locale={locale} label={t.logout} />
            </div>
          </div>

          {dbError && (
            <p
              role="alert"
              className="mt-8 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
            >
              {t.errorDb}
            </p>
          )}

          {limitReached && (
            <p className="mt-8 rounded-xl border border-rule bg-white px-4 py-3 text-sm text-ink-soft">
              {t.planLimit}{" "}
              <Link
                href={`/${locale}#pro`}
                className="font-medium text-accent underline underline-offset-2"
              >
                {t.seePro}
              </Link>
            </p>
          )}

          {/* Contracts */}
          <section className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                {t.contractsTitle}
                <span className="ml-2 text-sm font-normal text-ink-faint">
                  {contractsUsed}
                  {pro ? "" : ` / ${FREE_LIMITS.contracts}`}
                </span>
              </h2>
              <Link
                href={`/${locale}/builder`}
                className="inline-flex min-h-[40px] items-center rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors duration-150 hover:bg-accent"
              >
                + {t.newContract}
              </Link>
            </div>

            {contracts.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-rule bg-white px-5 py-8 text-center text-sm text-ink-soft">
                {t.emptyContracts}
              </p>
            ) : (
              <ul className="mt-5 space-y-3">
                {contracts.map((c) => (
                  <li
                    key={c.id}
                    className="flex flex-col gap-4 rounded-2xl border border-rule bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-semibold tracking-[-0.01em] text-ink">
                          {c.clientName || "—"}
                        </span>
                        <span className="rounded-full border border-rule bg-paper-deep px-2.5 py-0.5 text-[11px] text-ink-soft">
                          № {c.number}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-sm text-ink-soft">
                        {c.service || "—"}
                      </p>
                      <p className="mt-1 text-xs text-ink-faint">
                        {formatMoney(c.amount, c.currency)} ·{" "}
                        {formatDay(c.updatedAt, locale)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Link
                        href={`/${locale}/builder?contract=${c.id}`}
                        className="min-h-[36px] rounded-full border border-rule bg-white px-4 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-paper"
                      >
                        {t.open}
                      </Link>
                      <DeleteButton
                        url={`/api/contracts/${c.id}`}
                        label={t.delete}
                        confirmText={t.deleteConfirm}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Invoices */}
          <section className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                {t.invoicesTitle}
                <span className="ml-2 text-sm font-normal text-ink-faint">
                  {invoicesUsed}
                  {pro ? "" : ` / ${FREE_LIMITS.invoices}`}
                </span>
              </h2>
              <Link
                href={`/${locale}/invoices`}
                className="inline-flex min-h-[40px] items-center rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors duration-150 hover:bg-accent"
              >
                + {t.newInvoice}
              </Link>
            </div>

            {invoices.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-rule bg-white px-5 py-8 text-center text-sm text-ink-soft">
                {t.emptyInvoices}
              </p>
            ) : (
              <ul className="mt-5 space-y-3">
                {invoices.map((inv) => (
                  <li
                    key={inv.id}
                    className="flex flex-col gap-4 rounded-2xl border border-rule bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-semibold tracking-[-0.01em] text-ink">
                          {inv.clientName || "—"}
                        </span>
                        <span className="rounded-full border border-rule bg-paper-deep px-2.5 py-0.5 text-[11px] text-ink-soft">
                          № {inv.number}
                        </span>
                        <span
                          className={
                            "rounded-full px-2.5 py-0.5 text-[11px] font-medium " +
                            (inv.status === "paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : inv.status === "sent"
                                ? "bg-accent-tint text-accent-deep"
                                : "bg-paper-deep text-ink-soft")
                          }
                        >
                          {statusLabel[inv.status] ?? t.statusDraft}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-faint">
                        {formatMoney(inv.total, inv.currency)} · {t.colDue}:{" "}
                        {formatDay(inv.dueDate, locale)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Link
                        href={`/${locale}/invoices?invoice=${inv.id}`}
                        className="min-h-[36px] rounded-full border border-rule bg-white px-4 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-paper"
                      >
                        {t.open}
                      </Link>
                      <DeleteButton
                        url={`/api/invoices/${inv.id}`}
                        label={t.delete}
                        confirmText={t.deleteConfirm}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <SecurityPanel
            locale={locale}
            title={t.securityTitle}
            subtitle={t.securitySubtitle}
            points={t.securityPoints}
            hasPassword={user.hasPassword}
            changePasswordTitle={t.changePasswordTitle}
            setPasswordTitle={t.setPasswordTitle}
            currentPasswordLabel={t.currentPassword}
            newPasswordLabel={t.newPassword}
            changePasswordButton={t.changePasswordButton}
            changingPassword={t.changingPassword}
            passwordChanged={t.passwordChanged}
            passwordSetHint={t.passwordSetHint}
            logoutAll={t.logoutAll}
            logoutAllWorking={t.logoutAllWorking}
            errorWeakPassword={t.errorWeakPassword}
            errorBadCredentials={t.errorBadCredentials}
            errorRateLimited={t.errorRateLimited}
            errorGeneric={t.errorGeneric}
          />

          <DeleteAccountButton
            locale={locale}
            hasPassword={user.hasPassword}
            oauthHint={t.deleteAccountOauthHint}
            title={t.deleteAccountTitle}
            text={t.deleteAccountText}
            button={t.deleteAccountButton}
            confirm={t.deleteAccountConfirm}
            cancel={t.deleteAccountCancel}
            passwordLabel={t.password}
            working={t.deleteAccountWorking}
            wrongPassword={t.errorBadCredentials}
            tooMany={t.errorRateLimited}
            failed={t.errorGeneric}
          />
        </div>
      </main>
      <Footer d={d} locale={locale} base="/dashboard" />
    </div>
  );
}

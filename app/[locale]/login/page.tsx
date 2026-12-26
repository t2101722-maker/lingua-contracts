import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthForm from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/auth";
import { getDict, isLocale } from "@/lib/i18n";
import { configuredOAuthProviders } from "@/lib/oauth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);

  const user = await getCurrentUser();
  if (user) redirect(`/${locale}/dashboard`);
  const providers = configuredOAuthProviders();

  return (
    <div className="min-h-screen">
      <Header locale={locale} nav={d.nav} base="/login" />
      <main className="relative overflow-hidden">
        <div
          className="glow-warm pointer-events-none absolute inset-x-0 top-0 h-64"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-20">
          <AuthForm locale={locale} providers={providers} />
        </div>
      </main>
      <Footer d={d} locale={locale} />
    </div>
  );
}

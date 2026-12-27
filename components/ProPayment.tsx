import type { Locale } from "@/lib/i18n";

const TEXT: Record<Locale, {
  title: string;
  text: string;
  kaspi: string;
  kaspiCard: string;
  kaspiPhone: string;
  kaspiRecipient: string;
  crypto: string;
  cryptoNet: string;
  paypal: string;
  payoneer: string;
  telegram: string;
  proof: string;
  note: string;
  notSet: string;
}> = {
  en: {
    title: "Pay for Pro",
    text: "Pro costs $12 per month. Choose any method below, then send us the payment proof.",
    kaspi: "Kaspi",
    kaspiCard: "Kaspi card",
    kaspiPhone: "Kaspi phone",
    kaspiRecipient: "Recipient",
    crypto: "Crypto (USDT)",
    cryptoNet: "Network",
    paypal: "PayPal",
    payoneer: "Payoneer",
    telegram: "Telegram Stars",
    proof: "Send payment proof",
    note: "We enable Pro within one business day after we receive the proof.",
    notSet: "Not configured yet. Write to us by email.",
  },
  ru: {
    title: "Оплата Pro",
    text: "Pro стоит $12 в месяц. Выберите любой способ ниже и отправьте нам чек об оплате.",
    kaspi: "Kaspi",
    kaspiCard: "Карта Kaspi",
    kaspiPhone: "Телефон Kaspi",
    kaspiRecipient: "Получатель",
    crypto: "Криптовалюта (USDT)",
    cryptoNet: "Сеть",
    paypal: "PayPal",
    payoneer: "Payoneer",
    telegram: "Telegram Stars",
    proof: "Отправить чек об оплате",
    note: "Мы включаем Pro в течение одного рабочего дня после получения чека.",
    notSet: "Ещё не настроено. Напишите нам на почту.",
  },
  kk: {
    title: "Pro төлемі",
    text: "Pro айына $12 тұрады. Төмендегі әдістердің кез келгенін таңдап, төлем чегін бізге жіберіңіз.",
    kaspi: "Kaspi",
    kaspiCard: "Kaspi картасы",
    kaspiPhone: "Kaspi телефоны",
    kaspiRecipient: "Алушы",
    crypto: "Криптовалюта (USDT)",
    cryptoNet: "Желі",
    paypal: "PayPal",
    payoneer: "Payoneer",
    telegram: "Telegram Stars",
    proof: "Төлем чегін жіберу",
    note: "Чекті алғаннан кейін бір жұмыс күні ішінде Pro қосамыз.",
    notSet: "Әзірге бапталмаған. Бізге email жазыңыз.",
  },
};

const kaspiCard = process.env.NEXT_PUBLIC_KASPI_CARD || "";
const kaspiPhone = process.env.NEXT_PUBLIC_KASPI_PHONE || "";
const kaspiName = process.env.NEXT_PUBLIC_KASPI_NAME || "";
const cryptoWallet = process.env.NEXT_PUBLIC_CRYPTO_USDT || "";
const cryptoNet = process.env.NEXT_PUBLIC_CRYPTO_NETWORK || "TRC20";
const paypalEmail = process.env.NEXT_PUBLIC_PAYPAL_EMAIL || "";
const payoneerEmail = process.env.NEXT_PUBLIC_PAYONEER_EMAIL || "";
const telegramUser = process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || "";
const ownerEmail = "t2101722@gmail.com";

export default function ProPayment({ locale }: { locale: Locale }) {
  const t = TEXT[locale] ?? TEXT.ru;
  const subject = encodeURIComponent("LinguaContracts Pro payment proof");
  const body = encodeURIComponent(
    "Hello! I paid $12 for Pro. My account email: \nPayment date: \nPayment method: \nAttached payment proof."
  );

  const hasKaspi = Boolean(kaspiCard || kaspiPhone);
  const hasCrypto = Boolean(cryptoWallet);
  const hasPaypal = Boolean(paypalEmail);
  const hasPayoneer = Boolean(payoneerEmail);
  const hasTelegram = Boolean(telegramUser);

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left">
      <h3 className="text-lg font-semibold text-paper">{t.title}</h3>
      <p className="mt-2 text-sm leading-6 text-paper/65">{t.text}</p>

      <div className="mt-5 space-y-4">
        {hasKaspi && (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-sm font-semibold text-paper">{t.kaspi}</div>
            <dl className="mt-3 grid gap-3 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-paper/45">{t.kaspiCard}</dt>
                <dd className="mt-1 font-mono text-sm text-paper">{kaspiCard || "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-paper/45">{t.kaspiPhone}</dt>
                <dd className="mt-1 font-mono text-sm text-paper">{kaspiPhone || "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-paper/45">{t.kaspiRecipient}</dt>
                <dd className="mt-1 text-sm text-paper">{kaspiName || "—"}</dd>
              </div>
            </dl>
          </div>
        )}

        {hasCrypto && (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-sm font-semibold text-paper">{t.crypto}</div>
            <div className="mt-2 text-xs text-paper/55">{t.cryptoNet}: {cryptoNet}</div>
            <div className="mt-2 break-all font-mono text-sm text-paper">{cryptoWallet}</div>
          </div>
        )}

        {hasPaypal && (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-sm font-semibold text-paper">{t.paypal}</div>
            <div className="mt-2 break-all text-sm text-paper">{paypalEmail}</div>
          </div>
        )}

        {hasPayoneer && (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-sm font-semibold text-paper">{t.payoneer}</div>
            <div className="mt-2 break-all text-sm text-paper">{payoneerEmail}</div>
          </div>
        )}

        {hasTelegram && (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-sm font-semibold text-paper">{t.telegram}</div>
            <div className="mt-2 text-sm text-paper">@{telegramUser.replace(/^@/, "")}</div>
          </div>
        )}

        {!hasKaspi && !hasCrypto && !hasPaypal && !hasPayoneer && !hasTelegram && (
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-paper/65">
            {t.notSet}
          </div>
        )}
      </div>

      <a
        href={`mailto:${ownerEmail}?subject=${subject}&body=${body}`}
        className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-accent hover:text-white"
      >
        {t.proof}
      </a>
      <p className="mt-3 text-xs leading-5 text-paper/45">{t.note}</p>
    </div>
  );
}

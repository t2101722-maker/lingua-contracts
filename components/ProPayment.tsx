import type { Locale } from "@/lib/i18n";

const TEXT: Record<Locale, {
  title: string;
  text: string;
  card: string;
  phone: string;
  name: string;
  proof: string;
  note: string;
}> = {
  en: {
    title: "Pay for Pro",
    text: "Pro costs $12 per month. Pay by Kaspi, then send the payment proof to us.",
    card: "Kaspi card",
    phone: "Kaspi phone",
    name: "Recipient",
    proof: "Send payment proof",
    note: "We enable Pro within one business day after we receive the proof.",
  },
  ru: {
    title: "Оплата Pro",
    text: "Pro стоит $12 в месяц. Оплатите через Kaspi, затем отправьте нам чек об оплате.",
    card: "Карта Kaspi",
    phone: "Телефон Kaspi",
    name: "Получатель",
    proof: "Отправить чек об оплате",
    note: "Мы включаем Pro в течение одного рабочего дня после получения чека.",
  },
  kk: {
    title: "Pro төлемі",
    text: "Pro айына $12 тұрады. Kaspi арқылы төлеп, төлем чегін бізге жіберіңіз.",
    card: "Kaspi картасы",
    phone: "Kaspi телефоны",
    name: "Алушы",
    proof: "Төлем чегін жіберу",
    note: "Чекті алғаннан кейін бір жұмыс күні ішінде Pro қосамыз.",
  },
};

const card = process.env.NEXT_PUBLIC_KASPI_CARD || "— — — —";
const phone = process.env.NEXT_PUBLIC_KASPI_PHONE || "—";
const name = process.env.NEXT_PUBLIC_KASPI_NAME || "—";
const ownerEmail = "t2101722@gmail.com";

export default function ProPayment({ locale }: { locale: Locale }) {
  const t = TEXT[locale] ?? TEXT.ru;
  const subject = encodeURIComponent("LinguaContracts Pro payment proof");
  const body = encodeURIComponent(
    "Hello! I paid $12 for Pro. My account email: \nPayment date: \nAttached payment proof."
  );

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left">
      <h3 className="text-lg font-semibold text-paper">{t.title}</h3>
      <p className="mt-2 text-sm leading-6 text-paper/65">{t.text}</p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.12em] text-paper/45">
            {t.card}
          </dt>
          <dd className="mt-1 font-mono text-sm text-paper">{card}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.12em] text-paper/45">
            {t.phone}
          </dt>
          <dd className="mt-1 font-mono text-sm text-paper">{phone}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.12em] text-paper/45">
            {t.name}
          </dt>
          <dd className="mt-1 text-sm text-paper">{name}</dd>
        </div>
      </dl>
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

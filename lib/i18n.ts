export type Locale = "en" | "ru" | "kk";

export const locales: Locale[] = ["en", "ru", "kk"];
export const defaultLocale: Locale = "ru";

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

export type Feature = { title: string; text: string };

export type Plan = {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  cta: string;
  popular?: string;
};

export type QA = { q: string; a: string };

export type Dict = {
  langName: string;
  nav: {
    features: string;
    how: string;
    pricing: string;
    faq: string;
    builder: string;
    cta: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: [string, string][];
    mockTitle: string;
    mockLines: string[];
    mockCheck: string[];
  };
  problems: { title: string; subtitle: string; items: Feature[] };
  features: { title: string; subtitle: string; items: Feature[] };
  steps: { title: string; subtitle: string; items: Feature[] };
  pricing: { title: string; subtitle: string; note: string; plans: Plan[] };
  lead: {
    badge: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    button: string;
    sending: string;
    success: string;
    error: string;
    note: string;
    benefits: string[];
  };
  faq: { title: string; items: QA[] };
  cta: { title: string; text: string; button: string };
  footer: { tagline: string; rights: string; note: string };
  builder: {
    title: string;
    subtitle: string;
    groupYou: string;
    groupDeal: string;
    groupClient: string;
    groupPayment: string;
    freelancerName: string;
    freelancerDetails: string;
    clientName: string;
    clientCountry: string;
    service: string;
    servicePh: string;
    amount: string;
    currency: string;
    startDate: string;
    deadline: string;
    paymentTerms: string;
    terms: { split: string; delivery: string; monthly: string };
    governingLaw: string;
    lawPh: string;
    preview: string;
    download: string;
    print: string;
    copy: string;
    copied: string;
    reset: string;
    savedNote: string;
    docDate: string;
    sigFreelancer: string;
    sigClient: string;
    signature: string;
    sample: {
      freelancerName: string;
      clientName: string;
      clientCountry: string;
      service: string;
      governingLaw: string;
    };
  };
};

const en: Dict = {
  langName: "English",
  nav: {
    features: "Features",
    how: "How it works",
    pricing: "Pricing",
    faq: "FAQ",
    builder: "Contract builder",
    cta: "Create contract",
  },
  hero: {
    badge: "For freelancers in the CIS and Kazakhstan",
    title1: "Contracts and invoices for foreign clients —",
    title2: "in three languages in 2 minutes",
    subtitle:
      "LinguaContracts helps freelancers work with clients from the USA and Europe. Fill the form once and get a ready contract in English, Russian and Kazakh. No lawyer needed.",
    ctaPrimary: "Create a contract for free",
    ctaSecondary: "See pricing",
    stats: [
      ["3", "languages in one document"],
      ["2 min", "to get a ready contract"],
      ["$29", "per month for Pro"],
    ],
    mockTitle: "SERVICE AGREEMENT",
    mockLines: [
      "This Agreement is made between the Contractor and the Client.",
      "The total price of the services is 1,500 USD.",
      "The Contractor delivers the result by the agreed deadline.",
    ],
    mockCheck: ["English, Russian and Kazakh", "Invoices and PDF", "No registration"],
  },
  problems: {
    title: "Why freelancers lose money and time",
    subtitle:
      "Three problems that every freelancer from the CIS and Kazakhstan faces when working abroad.",
    items: [
      {
        title: "Clients ask for a contract",
        text: "A client from the USA or Europe wants a clear agreement. Without a contract they refuse to work or delay payment.",
      },
      {
        title: "Legal English is hard",
        text: "One wrong word in a contract can cost you money. A lawyer costs more than the first order.",
      },
      {
        title: "Getting paid is unclear",
        text: "You do not know which currency, invoice and payment method to offer so the money arrives without problems.",
      },
    ],
  },
  features: {
    title: "All you need for a safe deal",
    subtitle: "One tool replaces a lawyer, a translator and a folder of templates.",
    items: [
      {
        title: "One contract in 3 languages",
        text: "English, Russian and Kazakh texts in the same document. Send the client the language they understand.",
      },
      {
        title: "Ready legal structure",
        text: "Parties, subject, price, deadlines, confidentiality and dispute resolution. Every section has its place.",
      },
      {
        title: "Invoices in one click",
        text: "Add an invoice to the contract and get a clean document for the client's accounting.",
      },
      {
        title: "Print or save as PDF",
        text: "Download the document as a file, print it or save it as PDF. Sign it with any e-signature service.",
      },
      {
        title: "Your data stays local",
        text: "This version works in your browser. Your client data is not sent to any server.",
      },
      {
        title: "Free to start",
        text: "Create your first contract for free. Pay only when you need unlimited contracts.",
      },
    ],
  },
  steps: {
    title: "How it works",
    subtitle: "From a deal in a chat to a signed contract in three steps.",
    items: [
      {
        title: "Fill the form",
        text: "Write who is the client, what service you provide, the amount and the deadline.",
      },
      {
        title: "Get the contract in 3 languages",
        text: "The builder creates the text in English, Russian and Kazakh at once.",
      },
      {
        title: "Send it to the client",
        text: "Download the file or PDF, sign it and start the work with confidence.",
      },
    ],
  },
  pricing: {
    title: "Simple pricing",
    subtitle: "Start for free. Upgrade when you win your first foreign client.",
    note: "Prices in USD. Local payment methods for the CIS and Kazakhstan are coming in the next release.",
    plans: [
      {
        name: "Free",
        price: "$0",
        period: "forever",
        desc: "To try the builder",
        features: [
          "1 contract per month",
          "All 3 languages",
          "Download as file and PDF",
          "No registration needed",
        ],
        cta: "Try for free",
      },
      {
        name: "Pro",
        price: "$29",
        period: "per month",
        desc: "For an active freelancer",
        features: [
          "Unlimited contracts",
          "Invoices",
          "Contract history in one place",
          "Email support",
        ],
        cta: "Start Pro",
        popular: "Popular",
      },
      {
        name: "Business",
        price: "$49",
        period: "per month",
        desc: "For teams and agencies",
        features: [
          "Everything in Pro",
          "Up to 5 team members",
          "Your logo in documents",
          "Priority support",
        ],
        cta: "Start Business",
      },
    ],
  },
  lead: {
    badge: "Pro early access",
    title: "Want unlimited contracts? Leave your email",
    subtitle:
      "We open Pro manually for the first users. Send your email and we will write to you within one day.",
    emailLabel: "Your email",
    emailPlaceholder: "you@example.com",
    button: "Request Pro access",
    sending: "Sending...",
    success: "Thank you! We received your request and will write to you soon.",
    error: "Could not send. Write to us directly:",
    note: "No spam. We use your email only to open Pro access.",
    benefits: [
      "Unlimited contracts",
      "Invoices",
      "Contract history",
      "Priority support",
    ],
  },
  faq: {
    title: "Questions and answers",
    items: [
      {
        q: "Is the contract legally valid?",
        a: "The builder creates a standard service agreement with all key sections. Before a large deal, ask a lawyer to check the text. The document is a good base that saves you hours.",
      },
      {
        q: "Which languages are supported?",
        a: "English, Russian and Kazakh. You get all three texts in one document.",
      },
      {
        q: "Can I sign the contract online?",
        a: "Yes. Download the file or PDF and send it to any e-signature service, or print and sign it.",
      },
      {
        q: "How do I pay for Pro?",
        a: "Card payments and local payment methods for the CIS and Kazakhstan will be added in the next release. Until then, write to us and we will enable Pro manually.",
      },
      {
        q: "Is my data safe?",
        a: "In this version the builder works fully in your browser. The contract data is not sent to the server.",
      },
    ],
  },
  cta: {
    title: "Win your first foreign client with a proper contract",
    text: "Create a contract in English, Russian and Kazakh right now. It is free.",
    button: "Open the contract builder",
  },
  footer: {
    tagline: "Multilingual contracts for freelancers in the CIS and Kazakhstan.",
    rights: "All rights reserved.",
    note: "MVP version. Payments and accounts are coming soon.",
  },
  builder: {
    title: "Contract builder",
    subtitle: "Fill the fields and get the contract in three languages at once.",
    groupYou: "You",
    groupDeal: "Deal",
    groupClient: "Client",
    groupPayment: "Payment",
    freelancerName: "Your name or company",
    freelancerDetails: "Your details (country, ID or company number)",
    clientName: "Client name or company",
    clientCountry: "Client country",
    service: "Service description",
    servicePh: "For example: WordPress website design and development",
    amount: "Amount",
    currency: "Currency",
    startDate: "Start date",
    deadline: "Deadline",
    paymentTerms: "Payment terms",
    terms: {
      split: "50% upfront, 50% on delivery",
      delivery: "100% after delivery",
      monthly: "Monthly, on the 1st day",
    },
    governingLaw: "Governing law",
    lawPh: "For example: England and Wales",
    preview: "Preview",
    download: "Download HTML",
    print: "Print / Save PDF",
    copy: "Copy text",
    copied: "Copied",
    reset: "Reset",
    savedNote: "Draft is saved in your browser",
    docDate: "Contract date",
    sigFreelancer: "Contractor",
    sigClient: "Client",
    signature: "Signature",
    sample: {
      freelancerName: "Alex Ivanov",
      clientName: "Bright Studio LLC",
      clientCountry: "United States",
      service: "Landing page design and development",
      governingLaw: "England and Wales",
    },
  },
};

const ru: Dict = {
  langName: "Русский",
  nav: {
    features: "Возможности",
    how: "Как это работает",
    pricing: "Цены",
    faq: "Вопросы",
    builder: "Конструктор контрактов",
    cta: "Создать контракт",
  },
  hero: {
    badge: "Для фрилансеров СНГ и Казахстана",
    title1: "Контракты и счета для зарубежных клиентов —",
    title2: "на трёх языках за 2 минуты",
    subtitle:
      "LinguaContracts помогает фрилансерам работать с клиентами из США и Европы. Заполните форму один раз и получите готовый контракт на английском, русском и казахском. Без юриста.",
    ctaPrimary: "Создать контракт бесплатно",
    ctaSecondary: "Посмотреть цены",
    stats: [
      ["3", "языка в одном документе"],
      ["2 мин", "до готового контракта"],
      ["$29", "в месяц за Pro"],
    ],
    mockTitle: "ДОГОВОР ОКАЗАНИЯ УСЛУГ",
    mockLines: [
      "Настоящий Договор заключён между Исполнителем и Заказчиком.",
      "Общая стоимость услуг составляет 1 500 USD.",
      "Исполнитель передаёт результат в согласованный срок.",
    ],
    mockCheck: ["Английский, русский и казахский", "Счета и PDF", "Без регистрации"],
  },
  problems: {
    title: "Почему фрилансеры теряют деньги и время",
    subtitle:
      "Три проблемы, с которыми сталкивается каждый фрилансер из СНГ и Казахстана при работе с зарубежными клиентами.",
    items: [
      {
        title: "Клиент просит договор",
        text: "Клиент из США или Европы хочет понятное соглашение. Без договора он отказывается работать или затягивает оплату.",
      },
      {
        title: "Юридический английский — сложно",
        text: "Одно неверное слово в договоре может стоить денег. А юрист стоит дороже первого заказа.",
      },
      {
        title: "Непонятно, как получить оплату",
        text: "Вы не знаете, какую валюту, счёт и способ оплаты предложить, чтобы деньги пришли без проблем.",
      },
    ],
  },
  features: {
    title: "Всё для безопасной сделки",
    subtitle: "Один инструмент заменяет юриста, переводчика и папку с шаблонами.",
    items: [
      {
        title: "Один контракт на 3 языках",
        text: "Тексты на английском, русском и казахском в одном документе. Отправьте клиенту тот язык, который он понимает.",
      },
      {
        title: "Готовая юридическая структура",
        text: "Стороны, предмет, цена, сроки, конфиденциальность и разрешение споров. У каждого раздела своё место.",
      },
      {
        title: "Счёт в один клик",
        text: "Добавьте счёт к договору и получите аккуратный документ для бухгалтерии клиента.",
      },
      {
        title: "Печать или PDF",
        text: "Скачайте документ файлом, распечатайте или сохраните в PDF. Подпишите в любом сервисе электронной подписи.",
      },
      {
        title: "Данные остаются у вас",
        text: "Эта версия работает в браузере. Данные клиента не отправляются на сервер.",
      },
      {
        title: "Бесплатный старт",
        text: "Создайте первый контракт бесплатно. Платите только когда нужны контракты без ограничений.",
      },
    ],
  },
  steps: {
    title: "Как это работает",
    subtitle: "От договорённости в чате до подписанного контракта — три шага.",
    items: [
      {
        title: "Заполните форму",
        text: "Напишите, кто клиент, какую услугу вы оказываете, сумму и срок.",
      },
      {
        title: "Получите контракт на 3 языках",
        text: "Конструктор сразу создаёт текст на английском, русском и казахском.",
      },
      {
        title: "Отправьте клиенту",
        text: "Скачайте файл или PDF, подпишите и начинайте работу уверенно.",
      },
    ],
  },
  pricing: {
    title: "Простые цены",
    subtitle: "Начните бесплатно. Переходите на платный тариф, когда найдёте первого зарубежного клиента.",
    note: "Цены в долларах США. Оплата картой и местными способами для СНГ и Казахстана появится в следующем обновлении.",
    plans: [
      {
        name: "Free",
        price: "$0",
        period: "навсегда",
        desc: "Чтобы попробовать конструктор",
        features: [
          "1 контракт в месяц",
          "Все 3 языка",
          "Скачивание файлом и PDF",
          "Без регистрации",
        ],
        cta: "Попробовать бесплатно",
      },
      {
        name: "Pro",
        price: "$29",
        period: "в месяц",
        desc: "Для активного фрилансера",
        features: [
          "Контракты без ограничений",
          "Счета",
          "История контрактов в одном месте",
          "Поддержка по email",
        ],
        cta: "Начать Pro",
        popular: "Популярный",
      },
      {
        name: "Business",
        price: "$49",
        period: "в месяц",
        desc: "Для команд и агентств",
        features: [
          "Всё из Pro",
          "До 5 участников команды",
          "Ваш логотип в документах",
          "Приоритетная поддержка",
        ],
        cta: "Начать Business",
      },
    ],
  },
  lead: {
    badge: "Ранний доступ к Pro",
    title: "Нужны контракты без ограничений? Оставьте email",
    subtitle:
      "Первым пользователям мы включаем Pro вручную. Оставьте email — напишем в течение дня.",
    emailLabel: "Ваш email",
    emailPlaceholder: "you@example.com",
    button: "Запросить доступ к Pro",
    sending: "Отправляем...",
    success: "Спасибо! Мы получили заявку и скоро напишем вам.",
    error: "Не получилось отправить. Напишите нам напрямую:",
    note: "Без спама. Email нужен только чтобы открыть доступ к Pro.",
    benefits: [
      "Контракты без ограничений",
      "Счета",
      "История контрактов",
      "Приоритетная поддержка",
    ],
  },
  faq: {
    title: "Вопросы и ответы",
    items: [
      {
        q: "Имеет ли контракт юридическую силу?",
        a: "Конструктор создаёт стандартный договор оказания услуг со всеми ключевыми разделами. Перед крупной сделкой попросите юриста проверить текст. Документ — хорошая основа, которая экономит часы работы.",
      },
      {
        q: "Какие языки поддерживаются?",
        a: "Английский, русский и казахский. Все три текста вы получаете в одном документе.",
      },
      {
        q: "Можно ли подписать контракт онлайн?",
        a: "Да. Скачайте файл или PDF и отправьте в любой сервис электронной подписи, либо распечатайте и подпишите.",
      },
      {
        q: "Как оплатить Pro?",
        a: "Оплата картой и местные способы оплаты для СНГ и Казахстана появятся в следующем обновлении. До этого напишите нам — мы включим Pro вручную.",
      },
      {
        q: "Мои данные в безопасности?",
        a: "В этой версии конструктор работает полностью в вашем браузере. Данные контракта не отправляются на сервер.",
      },
    ],
  },
  cta: {
    title: "Найдите первого зарубежного клиента с нормальным контрактом",
    text: "Создайте контракт на английском, русском и казахском прямо сейчас. Это бесплатно.",
    button: "Открыть конструктор контрактов",
  },
  footer: {
    tagline: "Многоязычные контракты для фрилансеров СНГ и Казахстана.",
    rights: "Все права защищены.",
    note: "Версия MVP. Оплата и аккаунты скоро появятся.",
  },
  builder: {
    title: "Конструктор контрактов",
    subtitle: "Заполните поля и сразу получите контракт на трёх языках.",
    groupYou: "Вы",
    groupDeal: "Сделка",
    groupClient: "Клиент",
    groupPayment: "Оплата",
    freelancerName: "Ваше имя или компания",
    freelancerDetails: "Ваши реквизиты (страна, ИИН или номер компании)",
    clientName: "Имя или компания клиента",
    clientCountry: "Страна клиента",
    service: "Описание услуги",
    servicePh: "Например: дизайн и разработка лендинга",
    amount: "Сумма",
    currency: "Валюта",
    startDate: "Дата начала",
    deadline: "Срок сдачи",
    paymentTerms: "Условия оплаты",
    terms: {
      split: "50% аванс, 50% после сдачи",
      delivery: "100% после сдачи",
      monthly: "Ежемесячно, 1-го числа",
    },
    governingLaw: "Применимое право",
    lawPh: "Например: Англии и Уэльса",
    preview: "Предпросмотр",
    download: "Скачать HTML",
    print: "Печать / PDF",
    copy: "Копировать текст",
    copied: "Скопировано",
    reset: "Сбросить",
    savedNote: "Черновик сохраняется в браузере",
    docDate: "Дата договора",
    sigFreelancer: "Исполнитель",
    sigClient: "Заказчик",
    signature: "Подпись",
    sample: {
      freelancerName: "Иван Петров",
      clientName: "Bright Studio LLC",
      clientCountry: "США",
      service: "Дизайн и разработка лендинга",
      governingLaw: "Англии и Уэльса",
    },
  },
};

const kk: Dict = {
  langName: "Қазақша",
  nav: {
    features: "Мүмкіндіктер",
    how: "Қалай жұмыс істейді",
    pricing: "Бағалар",
    faq: "Сұрақтар",
    builder: "Шартнома құрастыру",
    cta: "Шартнома жасау",
  },
  hero: {
    badge: "ТМД және Қазақстан фрилансерлері үшін",
    title1: "Шетелдік клиенттерге арналған шартнома мен шот-фактура —",
    title2: "үш тілде, 2 минутта",
    subtitle:
      "LinguaContracts фрилансерлерге АҚШ пен Еуропа клиенттерімен жұмыс істеуге көмектеседі. Форманы бір рет толтырыңыз — ағылшын, орыс және қазақ тілдерінде дайын шартнома алыңыз. Заңгер қажет емес.",
    ctaPrimary: "Шартноманы тегін жасау",
    ctaSecondary: "Бағаларды көру",
    stats: [
      ["3", "бір құжаттағы тіл"],
      ["2 мин", "дайын шартномаға дейін"],
      ["$29", "Pro тарифі үшін айына"],
    ],
    mockTitle: "ҚЫЗМЕТ КӨРСЕТУ ШАРТЫ",
    mockLines: [
      "Осы Шарт Орындаушы мен Тапсырыс беруші арасында жасалды.",
      "Қызметтердің жалпы құны 1 500 USD құрайды.",
      "Орындаушы нәтижені келісілген мерзімде тапсырады.",
    ],
    mockCheck: ["Ағылшын, орыс және қазақ тілдері", "Шот-фактура мен PDF", "Тіркелусіз"],
  },
  problems: {
    title: "Неліктен фрилансерлер ақша мен уақытын жоғалтады",
    subtitle:
      "ТМД мен Қазақстандағы әр фрилансер шетелде жұмыс істегенде кездесетін үш мәселе.",
    items: [
      {
        title: "Клиент шартнома сұрайды",
        text: "АҚШ немесе Еуропа клиенті нақты келісімді қалайды. Шартномасыз ол жұмыс істемейді немесе төлемді кейінге қалдырады.",
      },
      {
        title: "Заңдық мәтінді ағылшынша түсіну қиын",
        text: "Шартномадағы бір қате сөз ақшаға әкеп соғуы мүмкін. Ал заңгер алғашқы тапсырыстан қымбат.",
      },
      {
        title: "Төлемді қалай алу түсініксіз",
        text: "Ақша кедергісіз келуі үшін қай валютаны, шот-фактураны және төлем әдісін ұсыну керегін білмейсіз.",
      },
    ],
  },
  features: {
    title: "Қауіпсіз мәмілеге қажеттінің бәрі",
    subtitle: "Бір құрал заңгерді, аудармашыны және үлгілер қалтасын алмастырады.",
    items: [
      {
        title: "Бір шартнома — 3 тілде",
        text: "Ағылшын, орыс және қазақ мәтіндері бір құжатта. Клиентке түсінетін тілде жіберіңіз.",
      },
      {
        title: "Дайын заңдық құрылым",
        text: "Тараптар, мәміле пәні, бағасы, мерзімдер, құпиялылық және дауларды шешу. Әр бөлімнің өз орны бар.",
      },
      {
        title: "Шот-фактура бір басумен",
        text: "Шартномаға шот қосыңыз және клиенттің бухгалтериясына таза құжат алыңыз.",
      },
      {
        title: "Басып шығару немесе PDF",
        text: "Құжатты файл ретінде жүктеп алыңыз, басып шығарыңыз немесе PDF етіп сақтаңыз.",
      },
      {
        title: "Деректеріңіз сізде қалады",
        text: "Бұл нұсқа браузерде жұмыс істейді. Клиент деректері серверге жіберілмейді.",
      },
      {
        title: "Тегін бастау",
        text: "Алғашқы шартноманы тегін жасаңыз. Шексіз шартнома үшін ғана төлеңіз.",
      },
    ],
  },
  steps: {
    title: "Қалай жұмыс істейді",
    subtitle: "Чаттағы келісімнен қол қойылған шартномаға дейін — үш қадам.",
    items: [
      {
        title: "Форманы толтырыңыз",
        text: "Клиент кім, қандай қызмет көрсетесіз, сома мен мерзімді жазыңыз.",
      },
      {
        title: "Шартноманы 3 тілде алыңыз",
        text: "Құрастырушы ағылшын, орыс және қазақ мәтіндерін бірден жасайды.",
      },
      {
        title: "Клиентке жіберіңіз",
        text: "Файлды немесе PDF-ті жүктеп алып, қол қойыңыз және жұмысты сеніммен бастаңыз.",
      },
    ],
  },
  pricing: {
    title: "Қарапайым бағалар",
    subtitle: "Тегін бастаңыз. Алғашқы шетелдік клиентті жеңгенде жаңартыңыз.",
    note: "Бағалар АҚШ долларында. Картамен және ТМД мен Қазақстанның жергілікті төлем әдістерімен төлеу келесі жаңартуда қосылады.",
    plans: [
      {
        name: "Free",
        price: "$0",
        period: "мәңгі",
        desc: "Құрастырушыны сынау үшін",
        features: [
          "Айына 1 шартнома",
          "Барлық 3 тіл",
          "Файл және PDF жүктеу",
          "Тіркелу қажет емес",
        ],
        cta: "Тегін сынау",
      },
      {
        name: "Pro",
        price: "$29",
        period: "айына",
        desc: "Белсенді фрилансер үшін",
        features: [
          "Шексіз шартнома",
          "Шот-фактуралар",
          "Шартнома тарихы бір жерде",
          "Email қолдауы",
        ],
        cta: "Pro бастау",
        popular: "Танымал",
      },
      {
        name: "Business",
        price: "$49",
        period: "айына",
        desc: "Командалар мен агенттіктер үшін",
        features: [
          "Pro-дағының бәрі",
          "5 команда мүшесіне дейін",
          "Құжаттарда сіздің логотип",
          "Басым қолдау",
        ],
        cta: "Business бастау",
      },
    ],
  },
  lead: {
    badge: "Pro-ға ерте қолжетімділік",
    title: "Шексіз шартномалар керек пе? Email қалдырыңыз",
    subtitle:
      "Алғашқы пайдаланушыларға Pro-ды қолмен қосамыз. Email қалдырыңыз — бір күн ішінде жазамыз.",
    emailLabel: "Сіздің email",
    emailPlaceholder: "you@example.com",
    button: "Pro қолжетімділігін сұрау",
    sending: "Жіберілуде...",
    success: "Рахмет! Өтініміңізді алдық, жақын арада жазамыз.",
    error: "Жіберу мүмкін болмады. Бізге тікелей жазыңыз:",
    note: "Спам жоқ. Email тек Pro қолжетімділігін ашу үшін керек.",
    benefits: [
      "Шексіз шартномалар",
      "Шот-фактуралар",
      "Шартнома тарихы",
      "Басым қолдау",
    ],
  },
  faq: {
    title: "Сұрақтар мен жауаптар",
    items: [
      {
        q: "Шартноманың заңды күші бар ма?",
        a: "Құрастырушы барлық маңызды бөлімі бар стандартты қызмет көрсету шартын жасайды. Ірі мәміледен бұрын мәтінді заңгерге тексертуге беріңіз. Құжат уақытыңызды үнемдейтін жақсы негіз.",
      },
      {
        q: "Қандай тілдер қолданылады?",
        a: "Ағылшын, орыс және қазақ. Барлық үш мәтін бір құжатта келеді.",
      },
      {
        q: "Шартномаға онлайн қол қоюға бола ма?",
        a: "Иә. Файлды немесе PDF-ті жүктеп алып, электрондық қолтаңба сервисіне жіберіңіз немесе басып шығарып қол қойыңыз.",
      },
      {
        q: "Pro үшін қалай төлеймін?",
        a: "Картамен және ТМД мен Қазақстанның жергілікті төлем әдістерімен төлеу келесі жаңартуда қосылады. Оған дейін бізге жазыңыз — Pro-ды қолмен қосамыз.",
      },
      {
        q: "Деректерім қауіпсіз бе?",
        a: "Бұл нұсқада құрастырушы толықтай браузерде жұмыс істейді. Шартнома деректері серверге жіберілмейді.",
      },
    ],
  },
  cta: {
    title: "Дұрыс шартномамен алғашқы шетелдік клиентті жеңіңіз",
    text: "Шартноманы ағылшын, орыс және қазақ тілінде дәл қазір жасаңыз. Бұл тегін.",
    button: "Құрастырушыны ашу",
  },
  footer: {
    tagline: "ТМД және Қазақстан фрилансерлері үшін көптілді шартномалар.",
    rights: "Барлық құқықтар қорғалған.",
    note: "MVP нұсқасы. Төлемдер мен тіркелу жақын арада.",
  },
  builder: {
    title: "Шартнома құрастырушы",
    subtitle: "Өрістерді толтырыңыз — шартноманы бірден үш тілде алыңыз.",
    groupYou: "Сіз",
    groupDeal: "Мәміле",
    groupClient: "Клиент",
    groupPayment: "Төлем",
    freelancerName: "Сіздің атыңыз немесе компанияңыз",
    freelancerDetails: "Деректеріңіз (ел, ЖСН немесе компания нөмірі)",
    clientName: "Клиенттің аты немесе компаниясы",
    clientCountry: "Клиенттің елі",
    service: "Қызмет сипаттамасы",
    servicePh: "Мысалы: лендинг дизайны мен әзірлеу",
    amount: "Сома",
    currency: "Валюта",
    startDate: "Басталу күні",
    deadline: "Мерзімі",
    paymentTerms: "Төлем шарттары",
    terms: {
      split: "50% алдын ала, 50% тапсырғаннан кейін",
      delivery: "100% тапсырғаннан кейін",
      monthly: "Ай сайын, 1-ші күні",
    },
    governingLaw: "Қолданылатын құқық",
    lawPh: "Мысалы: Англия мен Уэльс",
    preview: "Алдын ала қарау",
    download: "HTML жүктеу",
    print: "Басып шығару / PDF",
    copy: "Мәтінді көшіру",
    copied: "Көшірілді",
    reset: "Тазарту",
    savedNote: "Жоба браузерде сақталады",
    docDate: "Шартнома күні",
    sigFreelancer: "Орындаушы",
    sigClient: "Тапсырыс беруші",
    signature: "Қолтаңба",
    sample: {
      freelancerName: "Алексей Иванов",
      clientName: "Bright Studio LLC",
      clientCountry: "АҚШ",
      service: "Лендинг дизайны және әзірлеу",
      governingLaw: "Англия мен Уэльс",
    },
  },
};

const dicts: Record<Locale, Dict> = { en, ru, kk };

export function getDict(locale: Locale): Dict {
  return dicts[locale];
}

const htmlLang: Record<Locale, string> = {
  en: "en",
  ru: "ru",
  kk: "kk",
};

export function htmlLangAttr(locale: Locale): string {
  return htmlLang[locale];
}

export const meta: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "LinguaContracts — Contracts in 3 languages for freelancers",
    description:
      "Create a ready service contract and invoice in English, Russian and Kazakh in 2 minutes. For freelancers in the CIS and Kazakhstan who work with foreign clients.",
  },
  ru: {
    title: "LinguaContracts — Контракты на 3 языках для фрилансеров",
    description:
      "Создайте готовый договор оказания услуг и счёт на английском, русском и казахском за 2 минуты. Для фрилансеров СНГ и Казахстана, которые работают с зарубежными клиентами.",
  },
  kk: {
    title: "LinguaContracts — Фрилансерлерге арналған 3 тілдегі шартномалар",
    description:
      "Ағылшын, орыс және қазақ тілінде дайын қызмет көрсету шартын және шот-фактураны 2 минутта жасаңыз. Шетелдік клиенттермен жұмыс істейтін ТМД және Қазақстан фрилансерлері үшін.",
  },
};

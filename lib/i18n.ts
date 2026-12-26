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
    account: string;
    invoices: string;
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
  tour: {
    launcher: string;
    step: string;
    of: string;
    next: string;
    back: string;
    skip: string;
    done: string;
    close: string;
    steps: Feature[];
  };
  trust: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Feature[];
    ownerTitle: string;
    ownerText: string;
  };
  cta: { title: string; text: string; button: string };
  footer: {
    tagline: string;
    rights: string;
    note: string;
    privacy: string;
    terms: string;
    security: string;
  };
  cookie: { text: string; link: string; accept: string };
  account: {
    loginTitle: string;
    loginSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    tabLogin: string;
    tabRegister: string;
    email: string;
    emailPh: string;
    password: string;
    passwordPh: string;
    passwordHint: string;
    agreePrefix: string;
    agreeTerms: string;
    agreeAnd: string;
    agreePrivacy: string;
    submitLogin: string;
    submitRegister: string;
    submitting: string;
    errorInvalidEmail: string;
    errorWeakPassword: string;
    errorEmailTaken: string;
    errorBadCredentials: string;
    errorRateLimited: string;
    errorDb: string;
    errorGeneric: string;
    oauthOr: string;
    oauthGoogle: string;
    oauthGithub: string;
    oauthYandex: string;
    errorOauthUnavailable: string;
    errorOauthFailed: string;
    errorOauthConflict: string;
    logout: string;
    dashboardTitle: string;
    dashboardSubtitle: string;
    planLabel: string;
    planFree: string;
    contractsTitle: string;
    invoicesTitle: string;
    newContract: string;
    newInvoice: string;
    emptyContracts: string;
    emptyInvoices: string;
    open: string;
    delete: string;
    deleteConfirm: string;
    colNumber: string;
    colClient: string;
    colAmount: string;
    colDate: string;
    colDue: string;
    colStatus: string;
    statusDraft: string;
    statusSent: string;
    statusPaid: string;
    backToAccount: string;
    invoicesLink: string;
    save: string;
    saving: string;
    saved: string;
    saveError: string;
    loginToSave: string;
    login: string;
    planLimit: string;
    seePro: string;
    deleteAccountTitle: string;
    deleteAccountText: string;
    deleteAccountButton: string;
    deleteAccountConfirm: string;
    deleteAccountCancel: string;
    deleteAccountWorking: string;
    deleteAccountOauthHint: string;
    securityTitle: string;
    securitySubtitle: string;
    securityPoints: string[];
    changePasswordTitle: string;
    setPasswordTitle: string;
    currentPassword: string;
    newPassword: string;
    changePasswordButton: string;
    changingPassword: string;
    passwordChanged: string;
    passwordSetHint: string;
    logoutAll: string;
    logoutAllWorking: string;
  };
  invoice: {
    navLabel: string;
    title: string;
    subtitle: string;
    groupYou: string;
    groupClient: string;
    groupInvoice: string;
    groupItems: string;
    freelancerName: string;
    freelancerDetails: string;
    clientName: string;
    clientDetails: string;
    clientDetailsPh: string;
    number: string;
    issueDate: string;
    dueDate: string;
    currency: string;
    status: string;
    statusDraft: string;
    statusSent: string;
    statusPaid: string;
    itemDesc: string;
    itemDescPh: string;
    qty: string;
    price: string;
    addItem: string;
    removeItem: string;
    paymentDetails: string;
    paymentDetailsPh: string;
    notes: string;
    notesPh: string;
    total: string;
    save: string;
    saving: string;
    saved: string;
    saveError: string;
    loginToSave: string;
    login: string;
    download: string;
    print: string;
    copy: string;
    copied: string;
    reset: string;
    savedNote: string;
  };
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
    account: "Account",
    invoices: "Invoices",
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
      ["$12", "per month for Pro"],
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
        title: "Client invoice",
        text: "Create an invoice with your details and line items, then download it or print it as a PDF.",
      },
      {
        title: "Print or save as PDF",
        text: "Download the document as a file, print it or save it as PDF. Sign it with any e-signature service.",
      },
      {
        title: "Your data stays local",
        text: "Without an account the builder works in your browser. Your client data is not sent to any server.",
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
    note: "Prices in USD. We turn on Pro manually after a request and reply by email within one day.",
    plans: [
      {
        name: "Free",
        price: "$0",
        period: "forever",
        desc: "To try the builder",
        features: [
          "3 saved contracts and 3 saved invoices in total",
          "All 3 languages",
          "Download as file, print or save as PDF",
          "Builder works without registration",
        ],
        cta: "Try for free",
      },
      {
        name: "Pro",
        price: "$12",
        period: "per month",
        desc: "For an active freelancer",
        features: [
          "Unlimited contracts and invoices",
          "History in one place",
          "Email support",
        ],
        cta: "Start Pro",
        popular: "Popular",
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
      "Unlimited contracts and invoices",
      "Contract history",
      "Email support",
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
        a: "For now we turn on Pro manually: leave a request on this page or email us, and we reply within one day with payment details. Online card payment will come later.",
      },
      {
        q: "Is my data safe?",
        a: "Without an account the builder works fully in your browser and the contract data is not sent to the server. With an account, contracts and invoices are stored in your personal history and only you can see them.",
      },
      {
        q: "Who is behind the service?",
        a: "LinguaContracts is an independent project from Kazakhstan. The owner is a private person. Questions and requests go to t2101722@gmail.com and a real person replies.",
      },
      {
        q: "Can I delete my account and data?",
        a: "Yes. The account page has a Delete account button. The account, contracts, invoices and sessions are removed at once, as described in the Privacy Policy.",
      },
    ],
  },
  tour: {
    launcher: "See how the site works",
    step: "Step",
    of: "of",
    next: "Next",
    back: "Back",
    skip: "Skip the guide",
    done: "Got it",
    close: "Close guide",
    steps: [
      {
        title: "Start here",
        text: "A contract in English, Russian and Kazakh in about a minute. The builder works without an account, so you can start right away.",
      },
      {
        title: "The document builds itself",
        text: "Fill in the form on the left and see the ready contract on the right. Download the file, print it or save it as PDF.",
      },
      {
        title: "Everything inside",
        text: "A full service agreement structure: parties, scope, price, deadlines, confidentiality and disputes. Plus invoices for your clients.",
      },
      {
        title: "Three steps",
        text: "Fill the form, get the text in 3 languages, send it to the client. No lawyer or translator needed.",
      },
      {
        title: "Fair price",
        text: "Free plan: 3 contracts and 3 invoices in total. Pro is $12 per month for unlimited documents. We turn it on after a request, no card needed now.",
      },
      {
        title: "Who we are",
        text: "An independent project from Kazakhstan. Open privacy policy and terms in 3 languages, one-click account deletion, and a real person answers your email.",
      },
    ],
  },
  trust: {
    eyebrow: "05",
    title: "Clear terms, no small print",
    subtitle: "We do not promise what we cannot do. Here is what you can check right now.",
    items: [
      {
        title: "Open documents",
        text: "The Privacy Policy and the Terms of Service are written in plain language and available in all three languages.",
      },
      {
        title: "You control your data",
        text: "Without an account nothing leaves your computer. With an account you can delete it and all documents in one click.",
      },
      {
        title: "No hidden charges",
        text: "The Free plan needs no card. Pro costs $12 per month and we turn it on by hand after your request.",
      },
      {
        title: "A real person answers",
        text: "Write to our email. The owner reads it and replies, usually within one day.",
      },
    ],
    ownerTitle: "Who is behind the service",
    ownerText:
      "LinguaContracts is an independent project from Kazakhstan. The owner is a private person, not a call center. Write directly:",
  },
  cta: {
    title: "Win your first foreign client with a proper contract",
    text: "Create a contract in English, Russian and Kazakh right now. It is free.",
    button: "Open the contract builder",
  },
  footer: {
    tagline: "Multilingual contracts for freelancers in the CIS and Kazakhstan.",
    rights: "All rights reserved.",
    note: "Accounts, contract history and invoices are live.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    security: "Security",
  },
  cookie: {
    text: "We use only necessary cookies to keep you signed in. No ads or trackers.",
    link: "Details",
    accept: "Accept",
  },
  account: {
    loginTitle: "Sign in to your account",
    loginSubtitle: "Your contracts and invoices stay in one place.",
    registerTitle: "Create a free account",
    registerSubtitle:
      "Save every contract and invoice and come back to them anytime.",
    tabLogin: "Sign in",
    tabRegister: "Create account",
    email: "Email",
    emailPh: "you@example.com",
    password: "Password",
    passwordPh: "At least 8 characters",
    passwordHint:
      "8+ characters: letters plus digits or symbols. Not 12345678 or qwerty.",
    agreePrefix: "By creating an account you accept the",
    agreeTerms: "Terms of Service",
    agreeAnd: "and",
    agreePrivacy: "Privacy Policy",
    submitLogin: "Sign in",
    submitRegister: "Create account",
    submitting: "Please wait...",
    errorInvalidEmail: "Enter a valid email.",
    errorWeakPassword:
      "Password is too simple. Use 8+ characters with letters and digits or symbols. Avoid 12345678, qwerty and repeats.",
    errorEmailTaken: "This email is already registered. Try to sign in.",
    errorBadCredentials: "Wrong email or password.",
    errorRateLimited: "Too many attempts. Wait a minute and try again.",
    errorDb: "Accounts are not available right now. Try again later.",
    errorGeneric: "Something went wrong. Try again.",
    oauthOr: "or continue with",
    oauthGoogle: "Continue with Google",
    oauthGithub: "Continue with GitHub",
    oauthYandex: "Continue with Yandex",
    errorOauthUnavailable:
      "This sign-in method is not set up yet. Use email and password.",
    errorOauthFailed:
      "Could not sign in through the service. Try again.",
    errorOauthConflict:
      "This email already has a password account. Sign in with your email and password.",
    logout: "Sign out",
    dashboardTitle: "Your account",
    dashboardSubtitle: "Contracts and invoices are saved for you.",
    planLabel: "Plan",
    planFree: "Free (Pro access is opened manually)",
    contractsTitle: "Contracts",
    invoicesTitle: "Invoices",
    newContract: "New contract",
    newInvoice: "New invoice",
    emptyContracts: "No saved contracts yet. Create your first one.",
    emptyInvoices: "No invoices yet. Create your first invoice.",
    open: "Open",
    delete: "Delete",
    deleteConfirm: "Delete this item? This cannot be undone.",
    colNumber: "Number",
    colClient: "Client",
    colAmount: "Amount",
    colDate: "Date",
    colDue: "Due date",
    colStatus: "Status",
    statusDraft: "Draft",
    statusSent: "Sent",
    statusPaid: "Paid",
    backToAccount: "Back to account",
    invoicesLink: "Invoices",
    save: "Save to history",
    saving: "Saving...",
    saved: "Saved",
    saveError: "Could not save. Try again.",
    loginToSave: "Sign in to save to your account:",
    login: "Sign in",
    planLimit:
      "The Free plan includes 3 contracts and 3 invoices per account in total. Pro removes this limit.",
    seePro: "See Pro",
    deleteAccountTitle: "Delete account",
    deleteAccountText:
      "This removes your account, contracts, invoices and sessions at once. This cannot be undone.",
    deleteAccountButton: "Delete account",
    deleteAccountConfirm: "Delete forever",
    deleteAccountCancel: "Cancel",
    deleteAccountWorking: "Deleting...",
    deleteAccountOauthHint:
      "This account has no password (you sign in through Google, GitHub or Yandex). Type DELETE to confirm.",
    securityTitle: "Account security",
    securitySubtitle:
      "A few steps that keep your contracts and invoices private.",
    securityPoints: [
      "Every contract and invoice is tied to your account. Other users cannot open, change or delete them.",
      "Passwords are stored only as a one-way hash. We never see your password.",
      "Changing your password signs out all other devices.",
    ],
    changePasswordTitle: "Change password",
    setPasswordTitle: "Set a password",
    currentPassword: "Current password",
    newPassword: "New password",
    changePasswordButton: "Save password",
    changingPassword: "Saving...",
    passwordChanged: "Password saved. Other devices are signed out.",
    passwordSetHint:
      "You sign in through Google, GitHub or Yandex. Set a password to also sign in with email.",
    logoutAll: "Sign out on all devices",
    logoutAllWorking: "Signing out...",
  },
  invoice: {
    navLabel: "Invoices",
    title: "Invoice builder",
    subtitle:
      "Create an invoice for your client. Print it, save it as PDF or keep it in your account.",
    groupYou: "You",
    groupClient: "Client",
    groupInvoice: "Invoice",
    groupItems: "Items",
    freelancerName: "Your name or company",
    freelancerDetails: "Your details (country, ID or company number)",
    clientName: "Client name or company",
    clientDetails: "Client details (address, tax number)",
    clientDetailsPh: "For example: 1200 Market St, San Francisco, CA",
    number: "Invoice number",
    issueDate: "Issue date",
    dueDate: "Due date",
    currency: "Currency",
    status: "Status",
    statusDraft: "Draft",
    statusSent: "Sent",
    statusPaid: "Paid",
    itemDesc: "Description",
    itemDescPh: "For example: Landing page design",
    qty: "Qty",
    price: "Price",
    addItem: "Add item",
    removeItem: "Remove",
    paymentDetails: "Payment details",
    paymentDetailsPh: "Bank name, account number, SWIFT, Wise or PayPal email",
    notes: "Notes",
    notesPh: "For example: Payment for the project under the contract dated ...",
    total: "Total due",
    save: "Save to history",
    saving: "Saving...",
    saved: "Saved",
    saveError: "Could not save. Try again.",
    loginToSave: "Sign in to keep invoices in your account:",
    login: "Sign in",
    download: "Download HTML",
    print: "Print / Save PDF",
    copy: "Copy text",
    copied: "Copied",
    reset: "Reset",
    savedNote:
      "A saved invoice is stored in your account. A new draft is not saved in the browser.",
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
    account: "Кабинет",
    invoices: "Счета",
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
      ["$12", "в месяц за Pro"],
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
        title: "Счёт для клиента",
        text: "Создайте счёт с вашими реквизитами и позициями, скачайте файлом или распечатайте в PDF.",
      },
      {
        title: "Печать или PDF",
        text: "Скачайте документ файлом, распечатайте или сохраните в PDF. Подпишите в любом сервисе электронной подписи.",
      },
      {
        title: "Данные остаются у вас",
        text: "Без аккаунта конструктор работает в браузере. Данные клиента не отправляются на сервер.",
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
    note: "Цены в USD. Pro включаем вручную после заявки — ответим на email в течение дня.",
    plans: [
      {
        name: "Free",
        price: "$0",
        period: "навсегда",
        desc: "Чтобы попробовать конструктор",
        features: [
          "3 сохранённых контракта и 3 счёта всего",
          "Все 3 языка",
          "Скачивание файлом, печать и PDF",
          "Конструктор без регистрации",
        ],
        cta: "Попробовать бесплатно",
      },
      {
        name: "Pro",
        price: "$12",
        period: "в месяц",
        desc: "Для активного фрилансера",
        features: [
          "Контракты и счета без ограничений",
          "История в одном месте",
          "Поддержка по email",
        ],
        cta: "Начать Pro",
        popular: "Популярный",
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
      "Контракты и счета без ограничений",
      "История контрактов",
      "Поддержка по email",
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
        a: "Пока мы включаем Pro вручную: оставьте заявку на этой странице или напишите на почту — ответим в течение дня и пришлём реквизиты для оплаты. Оплата картой онлайн появится позже.",
      },
      {
        q: "Мои данные в безопасности?",
        a: "Без аккаунта конструктор работает полностью в вашем браузере, данные не отправляются на сервер. С аккаунтом контракты и счета хранятся в вашей личной истории и видны только вам.",
      },
      {
        q: "Кто стоит за сервисом?",
        a: "LinguaContracts — независимый проект из Казахстана. Владелец — частное лицо. Вопросы и заявки приходят на t2101722@gmail.com, отвечает живой человек.",
      },
      {
        q: "Можно ли удалить аккаунт и данные?",
        a: "Да. В кабинете есть кнопка «Удалить аккаунт»: аккаунт, контракты, счета и сессии удаляются сразу, как и написано в Политике конфиденциальности.",
      },
    ],
  },
  tour: {
    launcher: "Посмотреть, как всё устроено",
    step: "Шаг",
    of: "из",
    next: "Далее",
    back: "Назад",
    skip: "Пропустить гид",
    done: "Понятно",
    close: "Закрыть гид",
    steps: [
      {
        title: "Начните здесь",
        text: "Контракт на английском, русском и казахском за минуту. Конструктор работает без аккаунта, начинать можно сразу.",
      },
      {
        title: "Документ собирается сам",
        text: "Заполняете форму слева — справа сразу готовый контракт. Скачайте файл, распечатайте или сохраните в PDF.",
      },
      {
        title: "Всё под рукой",
        text: "Полная структура договора: стороны, предмет, цена, сроки, конфиденциальность и споры. И счета для клиентов.",
      },
      {
        title: "Три шага",
        text: "Заполнили форму, получили текст на 3 языках, отправили клиенту. Юрист и переводчик не нужны.",
      },
      {
        title: "Честная цена",
        text: "Бесплатно: 3 контракта и 3 счёта всего. Pro — $12 в месяц за документы без ограничений. Включаем после заявки, карта сейчас не нужна.",
      },
      {
        title: "Кто мы",
        text: "Независимый проект из Казахстана. Открытые политика и условия на 3 языках, удаление аккаунта в один клик, на письма отвечает живой человек.",
      },
    ],
  },
  trust: {
    eyebrow: "05",
    title: "Понятные условия без мелкого шрифта",
    subtitle: "Мы не обещаем того, чего нет. Вот что можно проверить прямо сейчас.",
    items: [
      {
        title: "Открытые документы",
        text: "Политика конфиденциальности и условия использования написаны простым языком и доступны на трёх языках.",
      },
      {
        title: "Данные под вашим контролем",
        text: "Без аккаунта ничего не уходит с вашего компьютера. Аккаунт и все документы удаляются в один клик.",
      },
      {
        title: "Без скрытых платежей",
        text: "Для бесплатного тарифа карта не нужна. Pro стоит $12 в месяц, включаем вручную после заявки.",
      },
      {
        title: "Отвечает живой человек",
        text: "Напишите на почту. Письмо читает владелец сервиса и отвечает, обычно в течение дня.",
      },
    ],
    ownerTitle: "Кто стоит за сервисом",
    ownerText:
      "LinguaContracts — независимый проект из Казахстана. Владелец — частное лицо, а не колл-центр. Пишите напрямую:",
  },
  cta: {
    title: "Найдите первого зарубежного клиента с нормальным контрактом",
    text: "Создайте контракт на английском, русском и казахском прямо сейчас. Это бесплатно.",
    button: "Открыть конструктор контрактов",
  },
  footer: {
    tagline: "Многоязычные контракты для фрилансеров СНГ и Казахстана.",
    rights: "Все права защищены.",
    note: "Аккаунты, история контрактов и счета уже работают.",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    security: "Безопасность",
  },
  cookie: {
    text: "Мы используем только необходимые cookie, чтобы вы оставались в аккаунте. Без рекламы и трекеров.",
    link: "Подробнее",
    accept: "Принять",
  },
  account: {
    loginTitle: "Вход в кабинет",
    loginSubtitle: "Здесь хранятся ваши контракты и счета.",
    registerTitle: "Создайте бесплатный аккаунт",
    registerSubtitle:
      "Сохраняйте контракты и счета и возвращайтесь к ним в любой момент.",
    tabLogin: "Вход",
    tabRegister: "Регистрация",
    email: "Email",
    emailPh: "you@example.com",
    password: "Пароль",
    passwordPh: "Минимум 8 символов",
    passwordHint:
      "8+ символов: буквы и цифры или символы. Не 12345678 и не qwerty.",
    agreePrefix: "Создавая аккаунт, вы принимаете",
    agreeTerms: "Условия использования",
    agreeAnd: "и",
    agreePrivacy: "Политику конфиденциальности",
    submitLogin: "Войти",
    submitRegister: "Создать аккаунт",
    submitting: "Подождите...",
    errorInvalidEmail: "Введите правильный email.",
    errorWeakPassword:
      "Пароль слишком простой. Нужно минимум 8 символов: буквы и цифры или символы. Не подходят 12345678, qwerty, повторы и последовательности.",
    errorEmailTaken: "Этот email уже зарегистрирован. Попробуйте войти.",
    errorBadCredentials: "Неверный email или пароль.",
    errorRateLimited: "Слишком много попыток. Подождите минуту и попробуйте снова.",
    errorDb: "Аккаунты сейчас недоступны. Попробуйте позже.",
    errorGeneric: "Что-то пошло не так. Попробуйте ещё раз.",
    oauthOr: "или войдите через",
    oauthGoogle: "Войти через Google",
    oauthGithub: "Войти через GitHub",
    oauthYandex: "Войти через Яндекс",
    errorOauthUnavailable:
      "Этот способ входа ещё не настроен. Войдите по email и паролю.",
    errorOauthFailed: "Не удалось войти через сервис. Попробуйте ещё раз.",
    errorOauthConflict:
      "На этот email уже есть аккаунт с паролем. Войдите по email и паролю.",
    logout: "Выйти",
    dashboardTitle: "Ваш кабинет",
    dashboardSubtitle: "Контракты и счета сохраняются здесь.",
    planLabel: "Тариф",
    planFree: "Free (Pro включаем вручную)",
    contractsTitle: "Контракты",
    invoicesTitle: "Счета",
    newContract: "Новый контракт",
    newInvoice: "Новый счёт",
    emptyContracts: "Сохранённых контрактов пока нет. Создайте первый.",
    emptyInvoices: "Счетов пока нет. Создайте первый счёт.",
    open: "Открыть",
    delete: "Удалить",
    deleteConfirm: "Удалить эту запись? Отменить будет нельзя.",
    colNumber: "Номер",
    colClient: "Клиент",
    colAmount: "Сумма",
    colDate: "Дата",
    colDue: "Оплатить до",
    colStatus: "Статус",
    statusDraft: "Черновик",
    statusSent: "Отправлен",
    statusPaid: "Оплачен",
    backToAccount: "В кабинет",
    invoicesLink: "Счета",
    save: "Сохранить в историю",
    saving: "Сохраняем...",
    saved: "Сохранено",
    saveError: "Не удалось сохранить. Попробуйте ещё раз.",
    loginToSave: "Войдите, чтобы сохранять в кабинете:",
    login: "Войти",
    planLimit:
      "На бесплатном тарифе — 3 контракта и 3 счёта на аккаунт всего. Pro снимает это ограничение.",
    seePro: "Перейти к Pro",
    deleteAccountTitle: "Удалить аккаунт",
    deleteAccountText:
      "Аккаунт, контракты, счета и сессии удалятся сразу. Отменить это будет нельзя.",
    deleteAccountButton: "Удалить аккаунт",
    deleteAccountConfirm: "Удалить навсегда",
    deleteAccountCancel: "Отмена",
    deleteAccountWorking: "Удаляем...",
    deleteAccountOauthHint:
      "У этого аккаунта нет пароля (вы входите через Google, GitHub или Яндекс). Введите DELETE для подтверждения.",
    securityTitle: "Безопасность аккаунта",
    securitySubtitle:
      "Несколько шагов, которые держат ваши контракты и счета под замком.",
    securityPoints: [
      "Каждый контракт и счёт привязан к вашему аккаунту. Другие пользователи не могут открыть, изменить или удалить их.",
      "Пароль хранится только в виде необратимого хеша. Мы не видим ваш пароль.",
      "После смены пароля все другие устройства выходят из аккаунта.",
    ],
    changePasswordTitle: "Сменить пароль",
    setPasswordTitle: "Задать пароль",
    currentPassword: "Текущий пароль",
    newPassword: "Новый пароль",
    changePasswordButton: "Сохранить пароль",
    changingPassword: "Сохраняем...",
    passwordChanged: "Пароль сохранён. Остальные устройства вышли из аккаунта.",
    passwordSetHint:
      "Вы входите через Google, GitHub или Яндекс. Задайте пароль, чтобы входить ещё и по email.",
    logoutAll: "Выйти на всех устройствах",
    logoutAllWorking: "Выходим...",
  },
  invoice: {
    navLabel: "Счета",
    title: "Конструктор счетов",
    subtitle:
      "Создайте счёт для клиента. Распечатайте, сохраните в PDF или оставьте в кабинете.",
    groupYou: "Вы",
    groupClient: "Клиент",
    groupInvoice: "Счёт",
    groupItems: "Позиции",
    freelancerName: "Ваше имя или компания",
    freelancerDetails: "Ваши реквизиты (страна, ИИН или номер компании)",
    clientName: "Имя или компания клиента",
    clientDetails: "Реквизиты клиента (адрес, налоговый номер)",
    clientDetailsPh: "Например: 1200 Market St, San Francisco, CA",
    number: "Номер счёта",
    issueDate: "Дата счёта",
    dueDate: "Оплатить до",
    currency: "Валюта",
    status: "Статус",
    statusDraft: "Черновик",
    statusSent: "Отправлен",
    statusPaid: "Оплачен",
    itemDesc: "Описание",
    itemDescPh: "Например: Дизайн лендинга",
    qty: "Кол-во",
    price: "Цена",
    addItem: "Добавить позицию",
    removeItem: "Удалить",
    paymentDetails: "Реквизиты для оплаты",
    paymentDetailsPh:
      "Банк, номер счёта, SWIFT, Wise или PayPal email",
    notes: "Примечания",
    notesPh: "Например: Оплата за проект по договору от ...",
    total: "Итого к оплате",
    save: "Сохранить в историю",
    saving: "Сохраняем...",
    saved: "Сохранено",
    saveError: "Не удалось сохранить. Попробуйте ещё раз.",
    loginToSave: "Войдите, чтобы счёт сохранился в кабинете:",
    login: "Войти",
    download: "Скачать HTML",
    print: "Печать / PDF",
    copy: "Копировать текст",
    copied: "Скопировано",
    reset: "Сбросить",
    savedNote:
      "Сохранённый счёт хранится в кабинете. Новый черновик в браузере не сохраняется.",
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
    account: "Тіркелгі",
    invoices: "Шот-фактуралар",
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
      ["$12", "Pro тарифі үшін айына"],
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
        title: "Клиентке шот-фактура",
        text: "Деректемелеріңіз бен тармақтарыңызбен шот жасап, файл етіп жүктеңіз немесе PDF етіп басып шығарыңыз.",
      },
      {
        title: "Басып шығару немесе PDF",
        text: "Құжатты файл ретінде жүктеп алыңыз, басып шығарыңыз немесе PDF етіп сақтаңыз.",
      },
      {
        title: "Деректеріңіз сізде қалады",
        text: "Аккаунтсыз құрастырушы браузерде жұмыс істейді. Клиент деректері серверге жіберілмейді.",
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
    note: "Бағалар АҚШ долларында. Pro-ды өтінімнен кейін қолмен қосамыз — бір күн ішінде email арқылы жауап береміз.",
    plans: [
      {
        name: "Free",
        price: "$0",
        period: "мәңгі",
        desc: "Құрастырушыны сынау үшін",
        features: [
          "Тарихта барлығы 3 шартнома және 3 шот",
          "Барлық 3 тіл",
          "Файл етіп жүктеу, басып шығару және PDF",
          "Құрастырушы тіркелусіз",
        ],
        cta: "Тегін сынау",
      },
      {
        name: "Pro",
        price: "$12",
        period: "айына",
        desc: "Белсенді фрилансер үшін",
        features: [
          "Шексіз шартнома мен шот",
          "Тарих бір жерде",
          "Email қолдауы",
        ],
        cta: "Pro бастау",
        popular: "Танымал",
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
      "Шексіз шартнома мен шот",
      "Шартнома тарихы",
      "Email қолдауы",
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
        a: "Әзірге Pro-ды қолмен қосамыз: осы бетте өтінім қалдырыңыз немесе поштаға жазыңыз — бір күн ішінде жауап беріп, төлем деректемелерін жібереміз. Картамен онлайн төлеу кейінірек қосылады.",
      },
      {
        q: "Деректерім қауіпсіз бе?",
        a: "Аккаунтсыз құрастырушы толықтай браузерде жұмыс істейді, деректер серверге жіберілмейді. Аккаунтпен шартномалар мен шоттар жеке тарихыңызда сақталады және оларды тек сіз көресіз.",
      },
      {
        q: "Сервистің артында кім тұр?",
        a: "LinguaContracts — Қазақстандағы тәуелсіз жоба. Иесі — жеке тұлға. Сұрақтар мен өтінімдер t2101722@gmail.com мекенжайына келеді, тірі адам жауап береді.",
      },
      {
        q: "Аккаунт пен деректерді жоюға бола ма?",
        a: "Иә. Кабинетте «Аккаунтты жою» түймесі бар: аккаунт, шартномалар, шоттар және сессиялар бірден жойылады, Құпиялылық саясатында жазылғандай.",
      },
    ],
  },
  tour: {
    launcher: "Сайт қалай құрылғанын көріңіз",
    step: "Қадам",
    of: "/",
    next: "Келесі",
    back: "Артқа",
    skip: "Гидті өткізіп жіберу",
    done: "Түсінікті",
    close: "Гидті жабу",
    steps: [
      {
        title: "Осы жерден бастаңыз",
        text: "Ағылшын, орыс және қазақ тіліндегі шартнома — бір минутта. Құрастырушы аккаунтсыз жұмыс істейді, бірден бастауға болады.",
      },
      {
        title: "Құжат өзі жиналады",
        text: "Сол жақтағы форманы толтырыңыз — оң жақта дайын шартнома шығады. Файлды жүктеп алыңыз, басып шығарыңыз немесе PDF етіп сақтаңыз.",
      },
      {
        title: "Барлығы бір жерде",
        text: "Шартноманың толық құрылымы: тараптар, пән, баға, мерзімдер, құпиялылық және даулар. Және клиентке арналған шоттар.",
      },
      {
        title: "Үш қадам",
        text: "Форманы толтырдыңыз, 3 тілде мәтін алдыңыз, клиентке жібердіңіз. Заңгер де, аудармашы да қажет емес.",
      },
      {
        title: "Әділ баға",
        text: "Тегін: барлығы 3 шартнома және 3 шот. Pro — айына $12, құжаттар шектеусіз. Өтінімнен кейін қосамыз, карта қазір керек емес.",
      },
      {
        title: "Біз кімбіз",
        text: "Қазақстандағы тәуелсіз жоба. 3 тілдегі ашық саясат пен шарттар, аккаунтты бір басумен жою, хатқа тірі адам жауап береді.",
      },
    ],
  },
  trust: {
    eyebrow: "05",
    title: "Ұсақ жазбасыз түсінікті шарттар",
    subtitle: "Жоқ нәрсені уәде етпейміз. Мынаны қазір тексере аласыз.",
    items: [
      {
        title: "Ашық құжаттар",
        text: "Құпиялылық саясаты мен пайдалану шарттары қарапайым тілде жазылған және үш тілде де бар.",
      },
      {
        title: "Деректеріңіз өз қолыңызда",
        text: "Аккаунтсыз ештеңе компьютеріңізден шықпайды. Аккаунт пен барлық құжат бір басумен жойылады.",
      },
      {
        title: "Жасырын төлем жоқ",
        text: "Тегін тарифке карта керек емес. Pro айына $12 тұрады, өтінімнен кейін қолмен қосамыз.",
      },
      {
        title: "Тірі адам жауап береді",
        text: "Поштаға жазыңыз. Хатты сервис иесі оқып, әдетте бір күн ішінде жауап береді.",
      },
    ],
    ownerTitle: "Сервистің артында кім тұр",
    ownerText:
      "LinguaContracts — Қазақстандағы тәуелсіз жоба. Иесі — жеке тұлға, колл-орталық емес. Тікелей жазыңыз:",
  },
  cta: {
    title: "Дұрыс шартномамен алғашқы шетелдік клиентті жеңіңіз",
    text: "Шартноманы ағылшын, орыс және қазақ тілінде дәл қазір жасаңыз. Бұл тегін.",
    button: "Құрастырушыны ашу",
  },
  footer: {
    tagline: "ТМД және Қазақстан фрилансерлері үшін көптілді шартномалар.",
    rights: "Барлық құқықтар қорғалған.",
    note: "Аккаунттар, шартнома тарихы және шоттар жұмыс істейді.",
    privacy: "Құпиялылық саясаты",
    terms: "Пайдалану шарттары",
    security: "Қауіпсіздік",
  },
  cookie: {
    text: "Аккаунтта қалуыңыз үшін тек қажетті cookie қолданамыз. Жарнама мен трекерлер жоқ.",
    link: "Толығырақ",
    accept: "Қабылдау",
  },
  account: {
    loginTitle: "Кабинетке кіру",
    loginSubtitle: "Мұнда сіздің шартномаларыңыз бен шоттарыңыз сақталады.",
    registerTitle: "Тегін аккаунт жасаңыз",
    registerSubtitle:
      "Шартномалар мен шоттарды сақтап, кез келген уақытта қайта оралыңыз.",
    tabLogin: "Кіру",
    tabRegister: "Тіркелу",
    email: "Email",
    emailPh: "you@example.com",
    password: "Құпиясөз",
    passwordPh: "Кемінде 8 таңба",
    passwordHint:
      "8+ таңба: әріптер мен цифрлар немесе таңбалар. 12345678 немесе qwerty емес.",
    agreePrefix: "Аккаунт жасай отырып, сіз",
    agreeTerms: "Пайдалану шарттарын",
    agreeAnd: "және",
    agreePrivacy: "Құпиялылық саясатын",
    submitLogin: "Кіру",
    submitRegister: "Аккаунт жасау",
    submitting: "Күте тұрыңыз...",
    errorInvalidEmail: "Дұрыс email енгізіңіз.",
    errorWeakPassword:
      "Құпиясөз тым қарапайым. Кемінде 8 таңба: әріптер мен цифрлар немесе таңбалар керек. 12345678, qwerty, қайталаулар мен реттіліктер жарамайды.",
    errorEmailTaken: "Бұл email тіркелген. Кіруге тырысыңыз.",
    errorBadCredentials: "Email немесе құпиясөз қате.",
    errorRateLimited: "Әрекет тым көп. Бір минут күтіп, қайталаңыз.",
    errorDb: "Аккаунттар қазір қолжетімсіз. Кейінірек қайталаңыз.",
    errorGeneric: "Бірдеңе дұрыс болмады. Қайталап көріңіз.",
    oauthOr: "немесе мыналар арқылы кіріңіз",
    oauthGoogle: "Google арқылы кіру",
    oauthGithub: "GitHub арқылы кіру",
    oauthYandex: "Яндекс арқылы кіру",
    errorOauthUnavailable:
      "Бұл кіру тәсілі әзірге бапталмаған. Email және құпиясөзбен кіріңіз.",
    errorOauthFailed: "Сервис арқылы кіру мүмкін болмады. Қайталап көріңіз.",
    errorOauthConflict:
      "Бұл email-ге құпиясөзді аккаунт бар. Email және құпиясөзбен кіріңіз.",
    logout: "Шығу",
    dashboardTitle: "Сіздің кабинетіңіз",
    dashboardSubtitle: "Шартномалар мен шоттар осында сақталады.",
    planLabel: "Тариф",
    planFree: "Free (Pro қолмен қосылады)",
    contractsTitle: "Шартномалар",
    invoicesTitle: "Шот-фактуралар",
    newContract: "Жаңа шартнома",
    newInvoice: "Жаңа шот",
    emptyContracts: "Әзірге сақталған шартнома жоқ. Біріншісін жасаңыз.",
    emptyInvoices: "Әзірге шот жоқ. Бірінші шотты жасаңыз.",
    open: "Ашу",
    delete: "Жою",
    deleteConfirm: "Осы жазбаны жою керек пе? Бұны қайтару мүмкін емес.",
    colNumber: "Нөмірі",
    colClient: "Клиент",
    colAmount: "Сомасы",
    colDate: "Күні",
    colDue: "Төлеу мерзімі",
    colStatus: "Мәртебесі",
    statusDraft: "Жоба",
    statusSent: "Жіберілді",
    statusPaid: "Төленді",
    backToAccount: "Кабинетке",
    invoicesLink: "Шот-фактуралар",
    save: "Тарихқа сақтау",
    saving: "Сақталуда...",
    saved: "Сақталды",
    saveError: "Сақтау мүмкін болмады. Қайталаңыз.",
    loginToSave: "Кабинетте сақтау үшін кіріңіз:",
    login: "Кіру",
    planLimit:
      "Тегін тарифте аккаунтқа барлығы 3 шартнома және 3 шот беріледі. Pro бұл шектеуді алып тастайды.",
    seePro: "Pro-ға өту",
    deleteAccountTitle: "Аккаунтты жою",
    deleteAccountText:
      "Аккаунт, шартномалар, шоттар және сессиялар бірден жойылады. Бұны қайтару мүмкін емес.",
    deleteAccountButton: "Аккаунтты жою",
    deleteAccountConfirm: "Мүлдем жою",
    deleteAccountCancel: "Болдырмау",
    deleteAccountWorking: "Жойылуда...",
    deleteAccountOauthHint:
      "Бұл аккаунттың құпиясөзі жоқ (Google, GitHub немесе Яндекс арқылы кіресіз). Растау үшін DELETE деп жазыңыз.",
    securityTitle: "Аккаунт қауіпсіздігі",
    securitySubtitle:
      "Шартномаларыңыз бен шоттарыңызды қорғайтын бірнеше қадам.",
    securityPoints: [
      "Әр шартнома мен шот сіздің аккаунтыңызға байланған. Басқа пайдаланушылар оларды аша, өзгерте немесе жоя алмайды.",
      "Құпиясөз тек қайтымсыз хеш түрінде сақталады. Біз құпиясөзіңізді көрмейміз.",
      "Құпиясөзді ауыстырғаннан кейін басқа құрылғылардың барлығы аккаунттан шығады.",
    ],
    changePasswordTitle: "Құпиясөзді ауыстыру",
    setPasswordTitle: "Құпиясөз орнату",
    currentPassword: "Ағымдағы құпиясөз",
    newPassword: "Жаңа құпиясөз",
    changePasswordButton: "Құпиясөзді сақтау",
    changingPassword: "Сақталуда...",
    passwordChanged: "Құпиясөз сақталды. Басқа құрылғылар аккаунттан шықты.",
    passwordSetHint:
      "Сіз Google, GitHub немесе Яндекс арқылы кіресіз. Email арқылы да кіру үшін құпиясөз орнатыңыз.",
    logoutAll: "Барлық құрылғыдан шығу",
    logoutAllWorking: "Шығуда...",
  },
  invoice: {
    navLabel: "Шот-фактуралар",
    title: "Шот-фактура құрастырушы",
    subtitle:
      "Клиентке шот жасаңыз. Басып шығарыңыз, PDF етіп сақтаңыз немесе кабинетте сақтаңыз.",
    groupYou: "Сіз",
    groupClient: "Клиент",
    groupInvoice: "Шот",
    groupItems: "Тармақтар",
    freelancerName: "Сіздің атыңыз немесе компанияңыз",
    freelancerDetails: "Деректеріңіз (ел, ЖСН немесе компания нөмірі)",
    clientName: "Клиенттің аты немесе компаниясы",
    clientDetails: "Клиент деректері (мекенжай, салық нөмірі)",
    clientDetailsPh: "Мысалы: Алматы қ., Абай даңғылы, 10",
    number: "Шот нөмірі",
    issueDate: "Шот күні",
    dueDate: "Төлеу мерзімі",
    currency: "Валюта",
    status: "Мәртебесі",
    statusDraft: "Жоба",
    statusSent: "Жіберілді",
    statusPaid: "Төленді",
    itemDesc: "Сипаттама",
    itemDescPh: "Мысалы: Лендинг дизайны",
    qty: "Саны",
    price: "Бағасы",
    addItem: "Тармақ қосу",
    removeItem: "Жою",
    paymentDetails: "Төлем деректемелері",
    paymentDetailsPh:
      "Банк атауы, шот нөмірі, SWIFT, Wise немесе PayPal email",
    notes: "Ескертпелер",
    notesPh: "Мысалы: Келісімшарт бойынша жоба үшін төлем",
    total: "Төленуге тиіс",
    save: "Тарихқа сақтау",
    saving: "Сақталуда...",
    saved: "Сақталды",
    saveError: "Сақтау мүмкін болмады. Қайталаңыз.",
    loginToSave: "Шоттарды кабинетте сақтау үшін кіріңіз:",
    login: "Кіру",
    download: "HTML жүктеу",
    print: "Басып шығару / PDF",
    copy: "Мәтінді көшіру",
    copied: "Көшірілді",
    reset: "Тазарту",
    savedNote:
      "Сақталған шот кабинетте сақталады. Жаңа жоба браузерде сақталмайды.",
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

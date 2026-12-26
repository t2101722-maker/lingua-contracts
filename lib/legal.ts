import type { Locale } from "./i18n";

export type LegalSection = {
  id?: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalDoc = {
  title: string;
  subtitle: string;
  updated: string;
  sections: LegalSection[];
};

export const CONTACT_EMAIL = "t2101722@gmail.com";

const UPDATED: Record<Locale, string> = {
  en: "Last updated: 26 December 2026",
  ru: "Последнее обновление: 26 декабря 2026 г.",
  kk: "Соңғы жаңарту: 2026 жылғы 26 желтоқсан",
};

/* ---------------------------------- Privacy --------------------------------- */

const privacyRu: LegalDoc = {
  title: "Политика конфиденциальности и использование cookie",
  subtitle:
    "Здесь написано, какие данные собирает LinguaContracts, зачем они нужны, где хранятся и как их удалить.",
  updated: UPDATED.ru,
  sections: [
    {
      heading: "1. Общие положения",
      paragraphs: [
        "LinguaContracts (далее — «Сервис», сайт https://lingua-contracts.vercel.app) — конструктор контрактов и счетов для фрилансеров, работающих с зарубежными клиентами. Сервис доступен на английском, русском и казахском языках.",
        `Политика объясняет, как мы обрабатываем персональные данные. Пользуясь Сервисом и создавая аккаунт, вы соглашаетесь с этой Политикой. По любым вопросам пишите на ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "2. Какие данные мы собираем",
      list: [
        "Email — чтобы войти в аккаунт и связаться с вами по заявке на тариф Pro.",
        "Пароль — хранится только в виде необратимого хеша (scrypt). Сам пароль мы не видим и не храним.",
        "Данные контрактов и счетов, которые вы вводите: имена, реквизиты, суммы, описание работ, даты.",
        "Технические данные: IP-адрес и время запросов — нужны для защиты от спама и подбора паролей.",
        "Случайный идентификатор сессии в защищённой cookie — чтобы вы оставались в аккаунте.",
        "Если вы входите через Google, GitHub или Яндекс — подтверждённый email, имя и фото профиля. Пароль от этих сервисов мы не получаем.",
      ],
    },
    {
      heading: "3. Зачем мы обрабатываем данные",
      list: [
        "Чтобы дать вам войти в аккаунт и пользоваться кабинетом, конструктором и счетами.",
        "Чтобы сохранять и показывать только вам ваши контракты и счета.",
        "Чтобы защищать Сервис от взлома, спама и злоупотреблений (ограничение попыток входа, проверка паролей).",
        "Чтобы ответить на вашу заявку Pro, если вы её отправили.",
        "Мы не используем ваши данные для рекламы и не составляем профили.",
      ],
    },
    {
      heading: "4. Где и как хранятся данные",
      paragraphs: [
        "Данные аккаунтов, контрактов и счетов хранятся в базе данных Neon (PostgreSQL). Серверы базы находятся в США (Amazon Web Services, регион Огайо).",
        "Сайт размещён на Vercel. Соединение идёт по HTTPS. Доступ к базе есть только у владельца Сервиса по секретному ключу. Пароли хешируются, сессии хранятся в виде хеша токена.",
        `Сервисом управляет его владелец — физическое лицо. База и хостинг находятся в США, поэтому ваши данные передаются за пределы Казахстана. Создавая аккаунт, вы даёте согласие на эту передачу: без неё Сервис не может работать. Отозвать согласие можно, удалив аккаунт или написав на ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "5. Кто видит ваши данные",
      paragraphs: [
        "Ваши контракты и счета видите только вы. Другой пользователь не может открыть их, даже если знает ссылку: сервер каждый раз проверяет, что запись принадлежит вашему аккаунту.",
        "Мы не продаём и не передаём ваши данные посторонним. Технические подрядчики получают только то, что нужно для работы: Vercel — хостинг сайта, Neon — база данных, FormSubmit — доставка заявки Pro на нашу почту.",
      ],
    },
    {
      id: "cookies",
      heading: "6. Файлы cookie и локальное хранилище браузера",
      paragraphs: [
        "Cookie — небольшие файлы, которые сайт сохраняет в браузере. Мы используем только необходимые cookie, без рекламных и аналитических трекеров.",
      ],
      list: [
        "lc_session — cookie для входа в аккаунт. Недоступна для JavaScript (httpOnly), передаётся только по HTTPS, срок жизни 30 дней. Без неё вход в кабинет невозможен.",
        "localStorage, ключ lingua-contracts-builder-v1 — черновик контракта, который остаётся в вашем браузере и никуда не отправляется.",
        "localStorage, ключ lc-cookie-ok-v1 — отметка о том, что вы нажали «Принять» в уведомлении о cookie.",
      ],
    },
    {
      heading: "7. Сколько мы храним данные и как удалить аккаунт",
      paragraphs: [
        "Данные хранятся, пока существует ваш аккаунт. В кабинете есть кнопка «Удалить аккаунт»: после ввода пароля аккаунт, все контракты, счета, сессии и заявки, привязанные к аккаунту, удаляются сразу и безвозвратно.",
        "Cookie и черновики в браузере можно удалить в настройках браузера в любой момент.",
        "Для аккаунтов без пароля (вход через Google, GitHub или Яндекс) удаление подтверждается словом DELETE.",
      ],
    },
    {
      heading: "8. Ваши права",
      paragraphs: [
        "Вы можете запросить копию своих данных, их исправление или удаление, а также отозвать согласие на обработку. Напишите на " +
          CONTACT_EMAIL +
          " с адреса, указанного в аккаунте, и мы ответим в течение 30 дней.",
      ],
    },
    {
      heading: "9. Безопасность",
      paragraphs: [
        "Мы ограничиваем число попыток входа, регистрации, смены пароля и заявок. Счётчики хранятся в базе, поэтому ограничение работает на всех серверах. Пароль хранится только как хеш scrypt со случайной солью, сессия — как хеш случайного токена в защищённой cookie (httpOnly, SameSite, Secure).",
        "Каждый запрос к контракту или счёту проверяет, что запись принадлежит вашему аккаунту. Запросы на изменение данных принимаются только с этого сайта. В кабинете можно сменить пароль (после этого другие устройства выходят) и выйти на всех устройствах.",
        "Данные попадают в базу только параметрами запроса, что защищает от SQL-инъекций. Включены заголовки безопасности (запрет встраивания сайта в чужие рамки, строгий источник ресурсов, HTTPS).",
        "Если произойдёт утечка данных, мы сообщим затронутым пользователям на email и опишем, что произошло и какие меры приняты.",
      ],
    },
    {
      heading: "10. Дети",
      paragraphs: [
        "Сервис не предназначен для лиц младше 16 лет. Мы сознательно не собираем их данные.",
      ],
    },
    {
      heading: "11. Изменения Политики",
      paragraphs: [
        "Мы можем обновлять Политику. Новая версия публикуется на этой странице с новой датой обновления. Существенные изменения мы также сообщим на страницах Сервиса.",
      ],
    },
    {
      heading: "12. Контакты",
      paragraphs: [`По вопросам данных и конфиденциальности: ${CONTACT_EMAIL}.`],
    },
  ],
};

const privacyEn: LegalDoc = {
  title: "Privacy Policy and Cookie Rules",
  subtitle:
    "This page explains what data LinguaContracts collects, why we need it, where it is stored and how to delete it.",
  updated: UPDATED.en,
  sections: [
    {
      heading: "1. About this Policy",
      paragraphs: [
        "LinguaContracts (the Service, https://lingua-contracts.vercel.app) is a contract and invoice builder for freelancers who work with clients abroad. The Service is available in English, Russian and Kazakh.",
        `This Policy explains how we process personal data. By using the Service and creating an account you agree to this Policy. For any questions write to ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "2. What data we collect",
      list: [
        "Email — to sign you in and to contact you about your Pro request.",
        "Password — stored only as an irreversible hash (scrypt). We never see or keep your password.",
        "Contract and invoice data you enter: names, details, amounts, work description, dates.",
        "Technical data: IP address and request time — used to stop spam and password guessing.",
        "A random session identifier in a secure cookie — to keep you signed in.",
        "If you sign in with Google, GitHub or Yandex — a verified email, name and profile photo. We never receive the password for those services.",
      ],
    },
    {
      heading: "3. Why we process data",
      list: [
        "To let you sign in and use the account, the builder and invoices.",
        "To store your contracts and invoices and show them only to you.",
        "To protect the Service from abuse and attacks (login limits, password checks).",
        "To answer your Pro request if you send one.",
        "We do not use your data for ads and do not build profiles.",
      ],
    },
    {
      heading: "4. Where and how data is stored",
      paragraphs: [
        "Account, contract and invoice data is stored in a Neon (PostgreSQL) database. The database servers are in the USA (Amazon Web Services, Ohio region).",
        "The site is hosted on Vercel. Traffic goes over HTTPS. Only the Service owner has access to the database, through a secret key. Passwords are hashed; sessions are stored as a hashed token.",
        `The Service is run by its owner, an individual. The database and hosting are in the USA, so your data is transferred outside Kazakhstan. By creating an account you consent to this transfer: the Service cannot work without it. You can withdraw consent by deleting your account or writing to ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "5. Who can see your data",
      paragraphs: [
        "Only you can see your contracts and invoices. Another user cannot open them even with a direct link: the server checks every time that the record belongs to your account.",
        "We do not sell or share your data. Technical providers get only what they need to work: Vercel hosts the site, Neon stores the database, FormSubmit delivers Pro requests to our mailbox.",
      ],
    },
    {
      id: "cookies",
      heading: "6. Cookies and browser local storage",
      paragraphs: [
        "Cookies are small files that a site stores in your browser. We use only necessary cookies, with no ad or analytics trackers.",
      ],
      list: [
        "lc_session — the sign-in cookie. It is not readable by JavaScript (httpOnly), goes only over HTTPS and lives for 30 days. Without it you cannot enter the account.",
        "localStorage, key lingua-contracts-builder-v1 — a contract draft that stays in your browser and is not sent anywhere.",
        "localStorage, key lc-cookie-ok-v1 — a mark that you pressed “Accept” in the cookie notice.",
      ],
    },
    {
      heading: "7. How long we keep data and how to delete an account",
      paragraphs: [
        "Data is kept while your account exists. The account page has a “Delete account” button: after you enter your password, the account, all contracts, invoices and sessions are deleted at once and cannot be restored.",
        "You can clear cookies and drafts in your browser settings at any time.",
        "For accounts without a password (Google, GitHub or Yandex sign-in), deletion is confirmed by typing DELETE.",
      ],
    },
    {
      heading: "8. Your rights",
      paragraphs: [
        "You can ask for a copy of your data, ask to correct or delete it, and withdraw your consent. Write from your account email to " +
          CONTACT_EMAIL +
          " and we will reply within 30 days.",
      ],
    },
    {
      heading: "9. Security",
      paragraphs: [
        "We limit sign-in, sign-up, password change and request attempts. The counters live in the database, so the limit works on every server. Passwords are stored only as a scrypt hash with a random salt; sessions are stored as a hash of a random token in a secure cookie (httpOnly, SameSite, Secure).",
        "Every contract or invoice request checks on the server that the record belongs to your account. Requests that change data are accepted only from this site. In the account you can change your password (other devices are signed out) and sign out everywhere.",
        "Data reaches the database only as query parameters, which protects against SQL injection. Security headers are on: the site cannot be framed by other sites, resources come only from this site, HTTPS is enforced.",
        "If a data breach happens, we will email affected users and explain what happened and what we did about it.",
      ],
    },
    {
      heading: "10. Children",
      paragraphs: [
        "The Service is not meant for people under 16. We do not knowingly collect their data.",
      ],
    },
    {
      heading: "11. Changes to this Policy",
      paragraphs: [
        "We may update this Policy. The new version appears on this page with a new date. We will also announce important changes on the Service pages.",
      ],
    },
    {
      heading: "12. Contact",
      paragraphs: [`For data and privacy questions: ${CONTACT_EMAIL}.`],
    },
  ],
};

const privacyKk: LegalDoc = {
  title: "Құпиялылық саясаты және cookie ережелері",
  subtitle:
    "Мұнда LinguaContracts қандай деректерді жинайтыны, олар не үшін қажет, қайда сақталатыны және қалай жойылатыны жазылған.",
  updated: UPDATED.kk,
  sections: [
    {
      heading: "1. Жалпы ережелер",
      paragraphs: [
        "LinguaContracts (бұдан әрі — «Сервис», https://lingua-contracts.vercel.app сайты) — шетелдік клиенттермен жұмыс істейтін фрилансерлерге арналған шартнома мен шот-фактура құрастырушы. Сервис ағылшын, орыс және қазақ тілдерінде қолжетімді.",
        `Саясат дербес деректерді өңдеу тәртібін түсіндіреді. Сервисті пайдаланып, аккаунт жасау арқылы сіз осы Саясатқа келісесіз. Сұрақтар бойынша ${CONTACT_EMAIL} мекенжайына жазыңыз.`,
      ],
    },
    {
      heading: "2. Қандай деректерді жинаймыз",
      list: [
        "Email — аккаунтқа кіру және Pro өтінімі бойынша хабарласу үшін.",
        "Құпиясөз — тек қайтымсыз хеш (scrypt) түрінде сақталады. Құпиясөздің өзін көрмейміз және сақтамаймыз.",
        "Сіз енгізген шартнома мен шот деректері: есімдер, деректемелер, сомалар, жұмыс сипаттамасы, күндер.",
        "Техникалық деректер: IP-мекенжай мен сұраныс уақыты — спам мен құпиясөзді болжаудан қорғау үшін.",
        "Қорғалған cookie ішіндегі кездейсоқ сессия идентификаторы — аккаунтта қалуыңыз үшін.",
        "Google, GitHub немесе Яндекс арқылы кірсеңіз — расталған email, атыңыз және профиль суреті. Ол сервистердің құпиясөзін біз алмаймыз.",
      ],
    },
    {
      heading: "3. Деректерді не үшін өңдейміз",
      list: [
        "Аккаунтқа кіріп, кабинетті, құрастырушыны және шоттарды пайдалануыңыз үшін.",
        "Шартномаларыңыз бен шоттарыңызды сақтап, тек сізге көрсету үшін.",
        "Сервисті бұзушылықтан қорғау үшін (кіру әрекеттерін шектеу, құпиясөз тексеруі).",
        "Pro өтініміңізге жауап беру үшін.",
        "Біз деректеріңізді жарнамаға пайдаланбаймыз және профиль жасамаймыз.",
      ],
    },
    {
      heading: "4. Деректер қайда және қалай сақталады",
      paragraphs: [
        "Аккаунт, шартнома және шот деректері Neon (PostgreSQL) базасында сақталады. База серверлері АҚШ-та (Amazon Web Services, Огайо аймағы).",
        "Сайт Vercel-де орналасқан. Байланыс HTTPS арқылы жүреді. Базаға қолжетімділік тек Сервис иесінде, құпия кілт арқылы. Құпиясөздер хештеледі, сессиялар токен хеші түрінде сақталады.",
        `Сервисті оның иесі — жеке тұлға басқарады. База мен хостинг АҚШ-та орналасқан, сондықтан деректеріңіз Қазақстаннан тысқары беріледі. Аккаунт жасау арқылы сіз бұл берілімге келісесіз: онсыз Сервис жұмыс істей алмайды. Келісімді аккаунтты жою арқылы немесе ${CONTACT_EMAIL} мекенжайына жазып қайтарып алуға болады.`,
      ],
    },
    {
      heading: "5. Деректеріңізді кім көреді",
      paragraphs: [
        "Шартномаларыңыз бен шоттарыңызды тек сіз көресіз. Басқа пайдаланушы сілтемені білсе де оларды аша алмайды: сервер жазбаның сіздің аккаунтыңызға тиесілі екенін тексеріп отырады.",
        "Біз деректеріңізді сатпаймыз және басқаларға бермейміз. Техникалық серіктестер тек жұмысқа қажетін алады: Vercel — сайт хостингі, Neon — дерекқор, FormSubmit — Pro өтінімін поштамызға жеткізу.",
      ],
    },
    {
      id: "cookies",
      heading: "6. Cookie файлдары және браузердің жергілікті жады",
      paragraphs: [
        "Cookie — сайттың браузерде сақтайтын шағын файлдары. Біз тек қажетті cookie қолданамыз, жарнамалық және аналитикалық трекерлер жоқ.",
      ],
      list: [
        "lc_session — аккаунтқа кіру cookie файлы. JavaScript оқи алмайды (httpOnly), тек HTTPS арқылы беріледі, мерзімі 30 күн. Онсыз кабинетке кіру мүмкін емес.",
        "localStorage, lingua-contracts-builder-v1 кілті — браузеріңізде қалатын шартнома жобасы, ешқайда жіберілмейді.",
        "localStorage, lc-cookie-ok-v1 кілті — cookie хабарламасында «Қабылдау» түймесін басқаныңыздың белгісі.",
      ],
    },
    {
      heading: "7. Деректерді қанша уақыт сақтаймыз және аккаунтты қалай жоюға болады",
      paragraphs: [
        "Деректер аккаунтыңыз бар кезде сақталады. Кабинетте «Аккаунтты жою» түймесі бар: құпиясөзді енгізгеннен кейін аккаунт, барлық шартномалар, шоттар және сессиялар бірден және қайтарымсыз жойылады.",
        "Cookie файлдары мен браузердегі жобаларды браузер параметрлерінен кез келген уақытта өшіруге болады.",
        "Құпиясөзі жоқ аккаунттарда (Google, GitHub немесе Яндекс арқылы кіру) жою DELETE сөзімен расталады.",
      ],
    },
    {
      heading: "8. Сіздің құқықтарыңыз",
      paragraphs: [
        "Деректеріңіздің көшірмесін сұрауға, оларды түзетуге немесе жоюға, келісімді қайтарып алуға құқығыңыз бар. Аккаунтта көрсетілген мекенжайдан " +
          CONTACT_EMAIL +
          " поштасына жазыңыз, 30 күн ішінде жауап береміз.",
      ],
    },
    {
      heading: "9. Қауіпсіздік",
      paragraphs: [
        "Кіру, тіркелу, құпиясөзді ауыстыру және өтінім әрекеттерінің санын шектейміз. Есептегіштер базада сақталады, сондықтан шектеу барлық серверлерде жұмыс істейді. Құпиясөз тек кездейсоқ тұзбен scrypt хеші түрінде, сессия қорғалған cookie-дегі (httpOnly, SameSite, Secure) кездейсоқ токен хеші түрінде сақталады.",
        "Шартнома немесе шот туралы әр сұраныс жазбаның сіздің аккаунтыңызға тиесілі екенін серверде тексереді. Деректерді өзгертетін сұраныстар тек осы сайттан қабылданады. Кабинетте құпиясөзді ауыстыруға (басқа құрылғылар шығады) және барлық құрылғыдан шығуға болады.",
        "Деректер базаға тек сұраныс параметрі ретінде жетеді — бұл SQL-инъекциядан қорғайды. Қауіпсіздік тақырыптары да қосулы: сайтты бөгде жақтауға салуға болмайды, ресурстар тек осы сайттан алынады, HTTPS міндетті.",
        "Деректер жинағы ағып кетсе, зардап шеккен пайдаланушыларға email арқылы хабарлап, не болғанын және қандай шара қолданғанымызды жазамыз.",
      ],
    },
    {
      heading: "10. Балалар",
      paragraphs: [
        "Сервис 16 жасқа толмаған адамдарға арналмаған. Біз олардың деректерін әдейі жинамаймыз.",
      ],
    },
    {
      heading: "11. Саясаттағы өзгерістер",
      paragraphs: [
        "Саясатты жаңартуымыз мүмкін. Жаңа нұсқа осы бетте жаңа күнмен жарияланады. Маңызды өзгерістерді Сервис беттерінде хабарлаймыз.",
      ],
    },
    {
      heading: "12. Байланыс",
      paragraphs: [`Деректер мен құпиялылық бойынша: ${CONTACT_EMAIL}.`],
    },
  ],
};

export const privacyDocs: Record<Locale, LegalDoc> = {
  en: privacyEn,
  ru: privacyRu,
  kk: privacyKk,
};

/* ----------------------------------- Terms ---------------------------------- */

const termsRu: LegalDoc = {
  title: "Условия использования",
  subtitle: "Правила работы с LinguaContracts: что мы делаем, что можно и чего нельзя.",
  updated: UPDATED.ru,
  sections: [
    {
      heading: "1. Принятие условий",
      paragraphs: [
        `Пользуясь сайтом LinguaContracts, вы соглашаетесь с этими Условиями и Политикой конфиденциальности. Если вы не согласны, не пользуйтесь Сервисом. Контакт: ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "2. Что делает Сервис",
      paragraphs: [
        "Сервис помогает заполнить и скачать контракт и счёт на английском, русском и казахском языках по готовым шаблонам. Сервис не является юридической фирмой и не оказывает юридические консультации.",
        "Шаблоны составляются по общим правилам и предоставляются «как есть». Перед подписанием проверьте документ — при необходимости покажите его юристу. Сервис не отвечает за юридическую силу документа в конкретной стране и конкретной ситуации.",
      ],
    },
    {
      heading: "3. Аккаунт",
      list: [
        "Указывайте рабочий email, к которому у вас есть доступ.",
        "Не передавайте пароль другим людям. Вы отвечаете за действия, сделанные через ваш аккаунт.",
        "Используйте сложный пароль: минимум 8 символов, буквы и цифры или символы, без простых сочетаний.",
        "Один человек — один аккаунт. Запрещено создавать аккаунты автоматически и массово.",
        "Вход через Google, GitHub или Яндекс возможен без пароля. Вы отвечаете за безопасность своих аккаунтов в этих сервисах.",
      ],
    },
    {
      heading: "4. Бесплатный тариф и Pro",
      paragraphs: [
        "Базовые функции бесплатны. Тариф Pro стоит 12 долларов США в месяц и подключается после заявки; состав функций может расширяться. Цену и условия Pro мы можем изменить, заранее сообщив об этом на сайте.",
        "На бесплатном тарифе можно создать 3 контракта и 3 счёта на аккаунт. Удаление записи не возвращает место в лимите. Pro снимает это ограничение.",
        "Когда появится онлайн-оплата, условия оплаты и возврата будут опубликованы на этой странице.",
      ],
    },
    {
      heading: "5. Допустимое использование",
      list: [
        "Нельзя взламывать Сервис, обходить ограничения доступа и мешать его работе.",
        "Нельзя загружать незаконный контент и использовать Сервис для мошенничества.",
        "Нельзя рассылать спам и автоматически создавать аккаунты.",
        "Нельзя копировать и перепродавать Сервис без письменного разрешения.",
      ],
    },
    {
      heading: "6. Ваши данные и документы",
      paragraphs: [
        "Введённые вами данные принадлежат вам. Вы даёте нам право хранить и обрабатывать их только для работы Сервиса — как описано в Политике конфиденциальности. Мы не проверяем содержимое ваших документов и не публикуем его.",
      ],
    },
    {
      heading: "7. Ограничение ответственности",
      paragraphs: [
        "Сервис предоставляется «как есть» и без гарантий бесперебойной работы. Мы не возмещаем упущенную выгоду, убытки из-за споров с клиентами, штрафы и последствия решений, принятых на основе документов, созданных в Сервисе. Максимальная ответственность ограничена суммой, которую вы заплатили за Сервис за последние 3 месяца.",
      ],
    },
    {
      heading: "8. Приостановка и удаление аккаунта",
      paragraphs: [
        "Вы можете удалить аккаунт в любой момент кнопкой в кабинете — данные удаляются безвозвратно. Мы можем ограничить доступ, если аккаунт нарушает эти Условия.",
      ],
    },
    {
      heading: "9. Изменения Условий",
      paragraphs: [
        "Мы можем обновлять Условия. Новая версия действует с момента публикации на этой странице. Если вы продолжаете пользоваться Сервисом, значит согласны с изменениями.",
      ],
    },
    {
      heading: "10. Применимое право",
      paragraphs: [
        "Условия регулируются законодательством Республики Казахстан. Споры решаются путём переписки; если не получается договориться — в суде по месту нахождения владельца Сервиса.",
      ],
    },
    {
      heading: "11. Контакты",
      paragraphs: [`По всем вопросам: ${CONTACT_EMAIL}.`],
    },
  ],
};

const termsEn: LegalDoc = {
  title: "Terms of Service",
  subtitle: "How LinguaContracts works, what you may do and what you may not do.",
  updated: UPDATED.en,
  sections: [
    {
      heading: "1. Accepting the Terms",
      paragraphs: [
        `By using LinguaContracts you agree to these Terms and to the Privacy Policy. If you do not agree, do not use the Service. Contact: ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "2. What the Service does",
      paragraphs: [
        "The Service helps you fill in and download contracts and invoices in English, Russian and Kazakh from ready templates. The Service is not a law firm and does not give legal advice.",
        "Templates follow common practice and are provided “as is”. Review your document before signing, and show it to a lawyer when needed. The Service is not responsible for the legal force of a document in a specific country or situation.",
      ],
    },
    {
      heading: "3. Your account",
      list: [
        "Use a working email address you can access.",
        "Do not share your password. You are responsible for actions made through your account.",
        "Use a strong password: at least 8 characters, letters plus digits or symbols, no trivial combinations.",
        "One person — one account. Automated or bulk account creation is not allowed.",
        "Google, GitHub or Yandex sign-in works without a password. You are responsible for the security of your accounts at those services.",
      ],
    },
    {
      heading: "4. Free plan and Pro",
      paragraphs: [
        "Core features are free. The Pro plan costs 12 US dollars per month and is enabled after a request; its feature set may grow. We may change the Pro price and terms, with notice on the site.",
        "The Free plan lets you create 3 contracts and 3 invoices per account. Deleting a record does not free a place in the limit. Pro removes this limit.",
        "When online payment is added, payment and refund terms will be published on this page.",
      ],
    },
    {
      heading: "5. Acceptable use",
      list: [
        "Do not hack the Service, bypass access limits or disrupt its work.",
        "Do not upload unlawful content and do not use the Service for fraud.",
        "Do not send spam and do not create accounts automatically.",
        "Do not copy or resell the Service without written permission.",
      ],
    },
    {
      heading: "6. Your data and documents",
      paragraphs: [
        "The data you enter belongs to you. You give us the right to store and process it only to run the Service, as described in the Privacy Policy. We do not review or publish the contents of your documents.",
      ],
    },
    {
      heading: "7. Limitation of liability",
      paragraphs: [
        "The Service is provided “as is” and without guarantees of uninterrupted work. We do not cover lost profit, losses from client disputes, fines or the results of decisions based on documents made in the Service. Our maximum liability is limited to the amount you paid for the Service in the last 3 months.",
      ],
    },
    {
      heading: "8. Suspension and account deletion",
      paragraphs: [
        "You can delete your account at any time with the button in your account — the data is removed for good. We may limit access if an account breaks these Terms.",
      ],
    },
    {
      heading: "9. Changes to the Terms",
      paragraphs: [
        "We may update these Terms. The new version applies from the moment it is published on this page. If you keep using the Service, you accept the changes.",
      ],
    },
    {
      heading: "10. Governing law",
      paragraphs: [
        "These Terms are governed by the laws of the Republic of Kazakhstan. Disputes are settled by email first; if that fails — by the court at the location of the Service owner.",
      ],
    },
    {
      heading: "11. Contact",
      paragraphs: [`For any questions: ${CONTACT_EMAIL}.`],
    },
  ],
};

const termsKk: LegalDoc = {
  title: "Пайдалану шарттары",
  subtitle: "LinguaContracts ережелері: не істейміз, не істеуге болады және болмайды.",
  updated: UPDATED.kk,
  sections: [
    {
      heading: "1. Шарттарды қабылдау",
      paragraphs: [
        `LinguaContracts сайтын пайдалану арқылы сіз осы Шарттармен және Құпиялылық саясатымен келісесіз. Келіспесеңіз, Сервисті пайдаланбаңыз. Байланыс: ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "2. Сервис не істейді",
      paragraphs: [
        "Сервис дайын үлгілер бойынша шартнома мен шот-фактураны ағылшын, орыс және қазақ тілдерінде толтырып, жүктеп алуға көмектеседі. Сервис заң фирмасы емес және заңдық кеңес бермейді.",
        "Үлгілер жалпы ережелер бойынша жасалған және «қандай бар, сондай» түрде беріледі. Қол қояр алдында құжатты тексеріңіз, қажет болса заңгерге көрсетіңіз. Сервис құжаттың нақты елдегі және нақты жағдайдағы заңды күшіне жауап бермейді.",
      ],
    },
    {
      heading: "3. Аккаунт",
      list: [
        "Қолжетімді жұмыс email мекенжайын көрсетіңіз.",
        "Құпиясөзді басқаларға бермеңіз. Аккаунтыңыз арқылы жасалған әрекеттерге өзіңіз жауап бересіз.",
        "Күрделі құпиясөз қолданыңыз: кемінде 8 таңба, әріптер мен цифрлар немесе таңбалар, қарапайым тіркестерсіз.",
        "Бір адам — бір аккаунт. Аккаунттарды автоматты түрде жаппай жасауға болмайды.",
        "Google, GitHub немесе Яндекс арқылы құпиясөзсіз кіруге болады. Ол сервистердегі аккаунттарыңыздың қауіпсіздігіне өзіңіз жауап бересіз.",
      ],
    },
    {
      heading: "4. Тегін тариф және Pro",
      paragraphs: [
        "Негізгі мүмкіндіктер тегін. Pro тарифі айына 12 АҚШ доллары тұрады және өтінімнен кейін қосылады; мүмкіндіктері кеңеюі мүмкін. Pro бағасы мен шарттарын өзгертуіміз мүмкін, алдын ала сайтта хабарлаймыз.",
        "Тегін тарифте аккаунтқа 3 шартнома және 3 шот жасауға болады. Жазбаны жою шектеудегі орынды босатпайды. Pro бұл шектеуді алып тастайды.",
        "Онлайн төлем қосылғанда, төлем және қайтару шарттары осы бетте жарияланады.",
      ],
    },
    {
      heading: "5. Рұқсат етілген пайдалану",
      list: [
        "Сервисті бұзуға, қолжетімділік шектеулерін айналып өтуге және жұмысына кедергі жасауға болмайды.",
        "Заңсыз контент жүктеуге және Сервисті алаяқтыққа пайдалануға болмайды.",
        "Спам жіберуге және аккаунттарды автоматты түрде жасауға болмайды.",
        "Жазбаша рұқсатсыз Сервисті көшіруге және қайта сатуға болмайды.",
      ],
    },
    {
      heading: "6. Сіздің деректеріңіз бен құжаттарыңыз",
      paragraphs: [
        "Сіз енгізген деректер сізге тиесілі. Оларды Сервис жұмысы үшін ғана сақтауға және өңдеуге рұқсат бересіз — Құпиялылық саясатында жазылғандай. Біз құжаттарыңыздың мазмұнын тексермейміз және жарияламаймыз.",
      ],
    },
    {
      heading: "7. Жауапкершілікті шектеу",
      paragraphs: [
        "Сервис «қандай бар, сондай» түрде және үздіксіз жұмысқа кепілдіксіз беріледі. Жоғалған пайдаға, клиенттермен даудан болған шығынға, айыппұлға және Сервисте жасалған құжаттар негізінде қабылданған шешімдер салдарына біз жауап бермейміз. Ең жоғары жауапкершілік соңғы 3 айда Сервис үшін төлеген сомаңызбен шектеледі.",
      ],
    },
    {
      heading: "8. Аккаунтты тоқтату және жою",
      paragraphs: [
        "Аккаунтты кабинеттегі түйме арқылы кез келген уақытта жоя аласыз — деректер қайтарымсыз жойылады. Аккаунт осы Шарттарды бұзса, қолжетімділікті шектеуіміз мүмкін.",
      ],
    },
    {
      heading: "9. Шарттардағы өзгерістер",
      paragraphs: [
        "Шарттарды жаңартуымыз мүмкін. Жаңа нұсқа осы бетте жарияланған сәттен қолданылады. Сервисті пайдалануды жалғастырсаңыз, өзгерістермен келісесіз.",
      ],
    },
    {
      heading: "10. Қолданылатын құқық",
      paragraphs: [
        "Шарттар Қазақстан Республикасының заңнамасымен реттеледі. Даулар алдымен хат алмасу арқылы шешіледі; болмаса — Сервис иесінің орналасқан жеріндегі сотта.",
      ],
    },
    {
      heading: "11. Байланыс",
      paragraphs: [`Барлық сұрақтар бойынша: ${CONTACT_EMAIL}.`],
    },
  ],
};

export const termsDocs: Record<Locale, LegalDoc> = {
  en: termsEn,
  ru: termsRu,
  kk: termsKk,
};

/* --------------------------------- Security --------------------------------- */

const securityRu: LegalDoc = {
  title: "Безопасность и защита данных",
  subtitle:
    "Что мы делаем, чтобы ваши документы и аккаунт оставались только вашими.",
  updated: UPDATED.ru,
  sections: [
    {
      heading: "1. Коротко",
      paragraphs: [
        "LinguaContracts хранит аккаунты и документы в базе Neon (PostgreSQL). Доступ к базе есть только у владельца по секретному ключу, который не хранится в коде. Сайт и база работают по HTTPS.",
      ],
    },
    {
      heading: "2. Аккаунт и пароли",
      list: [
        "Пароль хранится только как необратимый хеш scrypt со случайной солью. Мы не видим и не храним пароль в открытом виде.",
        "Сессия — случайный токен в cookie с флагами httpOnly, SameSite и Secure. В базе хранится только хеш токена.",
        "После смены пароля все другие устройства выходят из аккаунта. Кнопка «Выйти на всех устройствах» закрывает все сессии сразу.",
        "Простые пароли вроде 12345678 или qwerty не принимаются.",
      ],
    },
    {
      heading: "3. Защита от подбора и атак",
      list: [
        "Число попыток входа, регистрации, смены пароля и заявок ограничено. Счётчики хранятся в базе, поэтому ограничение работает на всех серверах и не сбрасывается перезапуском.",
        "Запросы, которые меняют данные, принимаются только с этого сайта — чужой сайт не может отправить запрос от вашего имени.",
        "Все запросы к базе идут с параметрами, а не склейкой строк, — это защищает от SQL-инъекций.",
        "Включены заголовки безопасности: запрет встраивания сайта в чужие рамки, строгий источник скриптов и ресурсов, HTTPS.",
        "Введённые данные очищаются и ограничиваются по длине, а при скачивании HTML экранируются.",
      ],
    },
    {
      heading: "4. Ваши документы видны только вам",
      paragraphs: [
        "Каждый запрос к контракту или счёту проверяет на сервере, что запись принадлежит вашему аккаунту. По чужой ссылке открыть, изменить или удалить документ нельзя — сервер вернёт «не найдено».",
      ],
    },
    {
      heading: "5. Вход через Google, GitHub и Яндекс",
      paragraphs: [
        "При входе через сервис мы получаем только подтверждённый email, имя и фото профиля. Пароль от Google, GitHub или Яндекса мы не получаем. Новый аккаунт создаётся только после того, как сервис подтвердил email.",
        "Если на этот email уже есть аккаунт с паролем, автоматическое связывание не происходит. Войдите по паролю — это защищает от захвата чужого аккаунта.",
      ],
    },
    {
      heading: "6. Если что-то пошло не так",
      paragraphs: [
        `Если вы заметили подозрительную активность, смените пароль в кабинете и нажмите «Выйти на всех устройствах», затем напишите на ${CONTACT_EMAIL}.`,
        "Если произойдёт утечка данных, мы сообщим затронутым пользователям на email и опишем, что произошло и что мы сделали.",
      ],
    },
    {
      heading: "7. Честно о гарантиях",
      paragraphs: [
        "Ни один сайт в мире не может гарантировать абсолютную защиту от взлома. Мы закрываем известные риски, храним минимум нужных данных и не продаём их. Мы не обещаем невозможного, но обязуемся сообщать об инцидентах и быстро их устранять.",
      ],
    },
    {
      heading: "8. Сообщить об уязвимости",
      paragraphs: [
        `Если вы нашли проблему в безопасности, напишите на ${CONTACT_EMAIL}. Мы ответим и исправим. Пожалуйста, не проверяйте уязвимости на чужих аккаунтах и не наносите вред Сервису.`,
      ],
    },
  ],
};

const securityEn: LegalDoc = {
  title: "Security and Data Protection",
  subtitle:
    "What we do to keep your documents and account yours alone.",
  updated: UPDATED.en,
  sections: [
    {
      heading: "1. In short",
      paragraphs: [
        "LinguaContracts stores accounts and documents in a Neon (PostgreSQL) database. Only the owner can reach the database, through a secret key that is not kept in the code. The site and the database work over HTTPS.",
      ],
    },
    {
      heading: "2. Account and passwords",
      list: [
        "Passwords are stored only as an irreversible scrypt hash with a random salt. We never see or keep your password in plain text.",
        "A session is a random token in a cookie with httpOnly, SameSite and Secure flags. The database keeps only the hash of the token.",
        "After a password change all other devices are signed out. The “Sign out on all devices” button closes every session at once.",
        "Simple passwords like 12345678 or qwerty are rejected.",
      ],
    },
    {
      heading: "3. Protection from guessing and attacks",
      list: [
        "Sign-in, sign-up, password change and request attempts are limited. Counters live in the database, so the limit works on every server and survives restarts.",
        "Requests that change data are accepted only from this site — another site cannot send a request on your behalf.",
        "All database queries use parameters, not string concatenation, which protects against SQL injection.",
        "Security headers are on: the site cannot be framed by other sites, scripts and resources come only from this site, HTTPS is enforced.",
        "Input is cleaned and cut to a fixed length, and HTML downloads are escaped.",
      ],
    },
    {
      heading: "4. Only you can see your documents",
      paragraphs: [
        "Every request for a contract or invoice checks on the server that the record belongs to your account. Another person cannot open, change or delete it through a direct link — the server answers “not found”.",
      ],
    },
    {
      heading: "5. Sign-in with Google, GitHub and Yandex",
      paragraphs: [
        "When you sign in through a service we receive only a verified email, name and profile photo. We never receive your Google, GitHub or Yandex password. A new account is created only after the service confirms the email.",
        "If this email already has a password account, we do not link it automatically. Sign in with your password — this prevents account takeover.",
      ],
    },
    {
      heading: "6. If something goes wrong",
      paragraphs: [
        `If you notice suspicious activity, change your password in the account, press “Sign out on all devices” and write to ${CONTACT_EMAIL}.`,
        "If a data breach happens, we will email affected users and explain what happened and what we did about it.",
      ],
    },
    {
      heading: "7. Honest about guarantees",
      paragraphs: [
        "No website in the world can guarantee complete protection from hacking. We close known risks, keep only the minimum data we need and never sell it. We do not promise the impossible, but we do promise to report incidents and fix them quickly.",
      ],
    },
    {
      heading: "8. Report a vulnerability",
      paragraphs: [
        `If you found a security problem, write to ${CONTACT_EMAIL}. We will reply and fix it. Please do not test vulnerabilities on other people's accounts and do not harm the Service.`,
      ],
    },
  ],
};

const securityKk: LegalDoc = {
  title: "Қауіпсіздік және деректерді қорғау",
  subtitle:
    "Құжаттарыңыз бен аккаунтыңыз тек сіздікі болуы үшін не істейміз.",
  updated: UPDATED.kk,
  sections: [
    {
      heading: "1. Қысқаша",
      paragraphs: [
        "LinguaContracts аккаунттар мен құжаттарды Neon (PostgreSQL) базасында сақтайды. Базаға тек иесі құпия кілт арқылы қол жеткізеді, ол кодта сақталмайды. Сайт пен база HTTPS арқылы жұмыс істейді.",
      ],
    },
    {
      heading: "2. Аккаунт және құпиясөздер",
      list: [
        "Құпиясөз тек кездейсоқ тұзбен қайтымсыз scrypt хеші түрінде сақталады. Біз құпиясөзді ашық түрде көрмейміз және сақтамаймыз.",
        "Сессия — httpOnly, SameSite және Secure флагтары бар cookie-дегі кездейсоқ токен. Базада тек токен хеші сақталады.",
        "Құпиясөзді ауыстырғаннан кейін басқа құрылғылардың барлығы шығады. «Барлық құрылғыдан шығу» түймесі барлық сессияны бірден жабады.",
        "12345678 немесе qwerty сияқты қарапайым құпиясөздер қабылданбайды.",
      ],
    },
    {
      heading: "3. Болжау мен шабуылдардан қорғау",
      list: [
        "Кіру, тіркелу, құпиясөзді ауыстыру және өтінім әрекеттерінің саны шектелген. Есептегіштер базада, сондықтан шектеу барлық серверлерде жұмыс істейді және қайта іске қосуда сақталады.",
        "Деректерді өзгертетін сұраныстар тек осы сайттан қабылданады — бөгде сайт сіздің атыңыздан сұраныс жібере алмайды.",
        "Базаға барлық сұраныс параметрлермен жіберіледі, жолдарды біріктіру жоқ — бұл SQL-инъекциядан қорғайды.",
        "Қауіпсіздік тақырыптары қосулы: сайтты бөгде жақтауға салуға болмайды, скрипттер мен ресурстар тек осы сайттан алынады, HTTPS міндетті.",
        "Енгізілген деректер тазартылып, ұзындығы шектеледі, ал HTML жүктеуде экрандалады.",
      ],
    },
    {
      heading: "4. Құжаттарыңызды тек сіз көресіз",
      paragraphs: [
        "Шартнома немесе шот туралы әр сұраныс жазбаның сіздің аккаунтыңызға тиесілі екенін серверде тексереді. Бөгде сілтеме арқылы құжатты ашу, өзгерту немесе жою мүмкін емес — сервер «табылмады» деп жауап береді.",
      ],
    },
    {
      heading: "5. Google, GitHub және Яндекс арқылы кіру",
      paragraphs: [
        "Сервис арқылы кіргенде біз тек расталған email, атыңызды және профиль суретін аламыз. Google, GitHub немесе Яндекс құпиясөзін алмаймыз. Жаңа аккаунт сервис email-ді растағаннан кейін ғана жасалады.",
        "Бұл email-ге құпиясөзді аккаунт бар болса, автоматты түрде байланыстырмаймыз. Құпиясөзбен кіріңіз — бұл біреудің аккаунтын басып алудан қорғайды.",
      ],
    },
    {
      heading: "6. Бірдеңе дұрыс болмаса",
      paragraphs: [
        `Күдікті әрекетті байқасаңыз, кабинетте құпиясөзді ауыстырып, «Барлық құрылғыдан шығу» түймесін басып, ${CONTACT_EMAIL} мекенжайына жазыңыз.`,
        "Деректер жинағы ағып кетсе, зардап шеккен пайдаланушыларға email арқылы хабарлап, не болғанын және қандай шара қолданғанымызды жазамыз.",
      ],
    },
    {
      heading: "7. Кепілдік туралы шынымен",
      paragraphs: [
        "Әлемдегі ешбір сайт бұзудан толық қорғанысқа кепілдік бере алмайды. Біз белгілі тәуекелдерді жабамыз, қажетті деректердің аз мөлшерін ғана сақтаймыз және оларды сатпаймыз. Мүмкін емес нәрсеге уәде бермейміз, бірақ оқиғалар туралы хабарлап, тез жоюға міндеттенеміз.",
      ],
    },
    {
      heading: "8. Осалдық туралы хабарлау",
      paragraphs: [
        `Қауіпсіздік мәселесін тапсаңыз, ${CONTACT_EMAIL} мекенжайына жазыңыз. Жауап беріп, түзетеміз. Басқа адамдардың аккаунттарында осалдықты тексермеңіз және Сервиске зиян келтірмеңіз.`,
      ],
    },
  ],
};

export const securityDocs: Record<Locale, LegalDoc> = {
  en: securityEn,
  ru: securityRu,
  kk: securityKk,
};

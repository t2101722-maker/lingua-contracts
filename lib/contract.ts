import type { Locale } from "./i18n";

export type PaymentTerms = "split" | "delivery" | "monthly";

export type ContractInput = {
  freelancerName: string;
  freelancerDetails: string;
  clientName: string;
  clientCountry: string;
  service: string;
  amount: string;
  currency: string;
  startDate: string;
  deadline: string;
  paymentTerms: PaymentTerms;
  governingLaw: string;
};

export type ContractSection = {
  heading: string;
  paragraphs: string[];
};

export type ContractDoc = {
  title: string;
  number: string;
  dateLabel: string;
  date: string;
  sections: ContractSection[];
  signatures: { left: string; right: string };
  signatureLabel: string;
};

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

export function contractNumber(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `LC-${y}${m}${d}`;
}

/**
 * Builds the contract text for the selected language.
 * All three language versions describe the same deal.
 */
export function buildContract(
  locale: Locale,
  input: ContractInput,
  now: Date = new Date()
): ContractDoc {
  const dateText = formatDate(now.toISOString().slice(0, 10), locale);
  const start = formatDate(input.startDate, locale);
  const deadline = formatDate(input.deadline, locale);
  const price = `${input.amount || "—"} ${input.currency}`;
  const contractor = input.freelancerName.trim() || "—";
  const details = input.freelancerDetails.trim();
  const client = input.clientName.trim() || "—";
  const country = input.clientCountry.trim() || "—";
  const service = input.service.trim() || "—";
  const law = input.governingLaw.trim() || "—";

  const number = contractNumber(now);
  const dateLabel =
    locale === "en" ? "Contract date" : locale === "kk" ? "Шартнома күні" : "Дата договора";

  if (locale === "en") {
    const paymentText =
      input.paymentTerms === "split"
        ? "The Client pays 50% before the work starts and 50% after the result is delivered."
        : input.paymentTerms === "monthly"
          ? "The Client pays the full amount on the 1st day of each month of work."
          : "The Client pays 100% after the result is delivered.";

    return {
      title: "SERVICE AGREEMENT",
      number,
      dateLabel,
      date: dateText,
      sections: [
        {
          heading: "1. Parties",
          paragraphs: [
            `This Agreement is made on ${dateText} between:`,
            `${contractor}${details ? ", " + details : ""} (the "Contractor"), and`,
            `${client}, ${country} (the "Client").`,
            "The Contractor and the Client are referred to together as the Parties.",
          ],
        },
        {
          heading: "2. Subject",
          paragraphs: [
            `The Contractor provides the following services: ${service}.`,
            "The Contractor delivers the result to the Client in electronic form. The Client reviews the result within 5 business days and sends comments if needed.",
          ],
        },
        {
          heading: "3. Price and payment",
          paragraphs: [
            `The total price of the services is ${price}.`,
            paymentText,
            "Payment is made to the Contractor's account or by another method agreed by the Parties in writing.",
          ],
        },
        {
          heading: "4. Deadlines",
          paragraphs: [
            `The Contractor starts the work on ${start} and delivers the result by ${deadline}.`,
            "If the Client does not send materials or feedback in time, the deadline moves by the same number of days.",
          ],
        },
        {
          heading: "5. Confidentiality",
          paragraphs: [
            "The Parties keep all commercial and technical information they receive during the work confidential and do not share it with third parties without written consent.",
          ],
        },
        {
          heading: "6. Liability",
          paragraphs: [
            "Each Party is responsible for its own obligations under this Agreement. The Contractor's total liability is limited to the price of the services under this Agreement.",
          ],
        },
        {
          heading: "7. Dispute resolution",
          paragraphs: [
            `The Parties first try to solve any dispute through talks. If talks fail, the dispute is resolved under the laws of ${law}.`,
            "The English, Russian and Kazakh versions of this Agreement have the same meaning. If the Parties cannot agree on a meaning, the English version applies.",
          ],
        },
      ],
      signatures: { left: contractor, right: client },
      signatureLabel: "Signature",
    };
  }

  if (locale === "kk") {
    const paymentText =
      input.paymentTerms === "split"
        ? "Тапсырыс беруші жұмыс басталғанға дейін 50%, нәтиже тапсырылғаннан кейін 50% төлейді."
        : input.paymentTerms === "monthly"
          ? "Тапсырыс беруші жұмыстың әр айының 1-ші күні толық соманы төлейді."
          : "Тапсырыс беруші нәтиже тапсырылғаннан кейін 100% төлейді.";

    return {
      title: "ҚЫЗМЕТ КӨРСЕТУ ШАРТЫ",
      number,
      dateLabel,
      date: dateText,
      sections: [
        {
          heading: "1. Тараптар",
          paragraphs: [
            `Осы Шарт ${dateText} күні мына тараптар арасында жасалды:`,
            `${contractor}${details ? ", " + details : ""} («Орындаушы»), және`,
            `${client}, ${country} («Тапсырыс беруші»).`,
            "Орындаушы мен Тапсырыс беруші бірге «Тараптар» деп аталады.",
          ],
        },
        {
          heading: "2. Шарт пәні",
          paragraphs: [
            `Орындаушы мына қызметтерді көрсетеді: ${service}.`,
            "Орындаушы нәтижені Тапсырыс берушіге электрондық түрде тапсырады. Тапсырыс беруші нәтижені 5 жұмыс күні ішінде қарап, қажет болса ескертулерін жібереді.",
          ],
        },
        {
          heading: "3. Бағасы және төлем тәртібі",
          paragraphs: [
            `Қызметтердің жалпы құны ${price} құрайды.`,
            paymentText,
            "Төлем Орындаушының шотына немесе Тараптар жазбаша келіскен басқа әдіспен жүргізіледі.",
          ],
        },
        {
          heading: "4. Мерзімдер",
          paragraphs: [
            `Орындаушы жұмысты ${start} бастайды және нәтижені ${deadline} дейін тапсырады.`,
            "Егер Тапсырыс беруші материалдарды немесе кері байланысты уақытында жібермесе, мерзім сонша күнге ұзартылады.",
          ],
        },
        {
          heading: "5. Құпиялылық",
          paragraphs: [
            "Тараптар жұмыс барысында алған коммерциялық және техникалық ақпаратты құпияда ұстайды және жазбаша келісімсіз үшінші тұлғаларға бермейді.",
          ],
        },
        {
          heading: "6. Жауапкершілік",
          paragraphs: [
            "Әр Тарап осы Шарт бойынша өз міндеттемелерін өзі орындайды. Орындаушының жалпы жауапкершілігі осы Шарт бойынша қызметтер құнымен шектеледі.",
          ],
        },
        {
          heading: "7. Дауларды шешу",
          paragraphs: [
            `Тараптар дауды алдымен келіссөздер арқылы шешуге тырысады. Келіспеген жағдайда дау ${law} заңдары бойынша шешіледі.`,
            "Осы Шарттың ағылшын, орыс және қазақ нұсқалары бірдей күшке ие. Мағынасы туралы келіспеген жағдайда ағылшын нұсқасы қолданылады.",
          ],
        },
      ],
      signatures: { left: contractor, right: client },
      signatureLabel: "Қолтаңба",
    };
  }

  // Russian (default)
  const paymentText =
    input.paymentTerms === "split"
      ? "Заказчик оплачивает 50% до начала работ и 50% после сдачи результата."
      : input.paymentTerms === "monthly"
        ? "Заказчик оплачивает полную сумму 1-го числа каждого месяца работ."
        : "Заказчик оплачивает 100% после сдачи результата.";

  return {
    title: "ДОГОВОР ОКАЗАНИЯ УСЛУГ",
    number,
    dateLabel,
    date: dateText,
    sections: [
      {
        heading: "1. Стороны",
        paragraphs: [
          `Настоящий Договор заключён ${dateText} между:`,
          `${contractor}${details ? ", " + details : ""} (далее — «Исполнитель»), и`,
          `${client}, ${country} (далее — «Заказчик»).`,
          "Исполнитель и Заказчик вместе именуются «Стороны».",
        ],
      },
      {
        heading: "2. Предмет договора",
        paragraphs: [
          `Исполнитель оказывает следующие услуги: ${service}.`,
          "Исполнитель передаёт результат Заказчику в электронном виде. Заказчик проверяет результат в течение 5 рабочих дней и при необходимости направляет замечания.",
        ],
      },
      {
        heading: "3. Стоимость и порядок оплаты",
        paragraphs: [
          `Общая стоимость услуг составляет ${price}.`,
          paymentText,
          "Оплата производится на счёт Исполнителя или другим способом, согласованным Сторонами в письменной форме.",
        ],
      },
      {
        heading: "4. Сроки",
        paragraphs: [
          `Исполнитель приступает к работе ${start} и передаёт результат до ${deadline}.`,
          "Если Заказчик не направляет материалы или обратную связь вовремя, срок сдвигается на то же количество дней.",
        ],
      },
      {
        heading: "5. Конфиденциальность",
        paragraphs: [
          "Стороны сохраняют конфиденциальность всей коммерческой и технической информации, полученной в ходе работы, и не передают её третьим лицам без письменного согласия.",
        ],
      },
      {
        heading: "6. Ответственность",
        paragraphs: [
          "Каждая Сторона отвечает по своим обязательствам по настоящему Договору. Общая ответственность Исполнителя ограничена стоимостью услуг по настоящему Договору.",
        ],
      },
      {
        heading: "7. Разрешение споров",
        paragraphs: [
          `Стороны сначала пытаются решить спор путём переговоров. Если договориться не удалось, спор разрешается по праву ${
            law === "—" ? "—" : law.charAt(0).toLowerCase() + law.slice(1)
          }.`,
          "Английская, русская и казахская версии настоящего Договора имеют одинаковое значение. При расхождении в толковании применяется английская версия.",
        ],
      },
    ],
    signatures: { left: contractor, right: client },
    signatureLabel: "Подпись",
  };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Returns a standalone HTML file for the contract (good for printing and Word). */
export function contractToHtml(doc: ContractDoc): string {
  const sections = doc.sections
    .map(
      (s) =>
        `<h2>${escapeHtml(s.heading)}</h2>\n` +
        s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n")
    )
    .join("\n");

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${escapeHtml(doc.title)} ${escapeHtml(doc.number)}</title>
<style>
  body { font-family: Georgia, "Times New Roman", serif; color: #111; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { font-size: 22px; text-align: center; letter-spacing: 1px; margin-bottom: 4px; }
  .meta { text-align: center; color: #555; font-size: 13px; margin-bottom: 28px; }
  h2 { font-size: 15px; margin: 22px 0 6px; }
  p { margin: 4px 0; font-size: 14px; text-align: justify; }
  .sign { display: flex; gap: 48px; margin-top: 48px; }
  .sign div { flex: 1; border-top: 1px solid #111; padding-top: 6px; font-size: 13px; }
</style>
</head>
<body>
<h1>${escapeHtml(doc.title)}</h1>
<div class="meta">№ ${escapeHtml(doc.number)} — ${escapeHtml(doc.dateLabel)}: ${escapeHtml(doc.date)}</div>
${sections}
<div class="sign">
  <div>${escapeHtml(doc.signatures.left)}<br>${escapeHtml(doc.signatureLabel)}: ______________________</div>
  <div>${escapeHtml(doc.signatures.right)}<br>${escapeHtml(doc.signatureLabel)}: ______________________</div>
</div>
</body>
</html>`;
}

/** Plain text version for the copy button. */
export function contractToText(doc: ContractDoc): string {
  const lines: string[] = [doc.title, `№ ${doc.number} — ${doc.dateLabel}: ${doc.date}`, ""];
  for (const s of doc.sections) {
    lines.push(s.heading);
    lines.push(...s.paragraphs);
    lines.push("");
  }
  lines.push(`${doc.signatures.left} — ${doc.signatureLabel}: ______________`);
  lines.push(`${doc.signatures.right} — ${doc.signatureLabel}: ______________`);
  return lines.join("\n");
}

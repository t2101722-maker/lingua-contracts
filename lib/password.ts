/**
 * Password rules: stops trivial passwords like "12345678", "qwertyui" or
 * "password123". Works together with the 8-character minimum.
 */
export type PasswordProblem = "too_short" | "too_long" | "too_common" | "too_simple";

const COMMON = new Set([
  "password",
  "passw0rd",
  "password1",
  "qwerty",
  "qwerty123",
  "qwertyui",
  "qwertyuiop",
  "asdfghjkl",
  "zxcvbnm",
  "12345678",
  "123456789",
  "1234567890",
  "87654321",
  "11111111",
  "00000000",
  "12121212",
  "iloveyou",
  "welcome",
  "welcome1",
  "admin123",
  "administrator",
  "abc12345",
  "abcd1234",
  "letmein1",
  "sunshine",
  "princess",
  "football",
  "baseball",
  "superman",
  "trustno1",
  "changeme",
  "freelance",
  "freelancer",
  "contract",
  "invoiceme",
  "parol123",
  "parolparol",
  "пароль",
  "йцукен",
  "йцукенг",
  "привет123",
  "казахстан",
  "алматы123",
  "астана123",
  "қазақстан",
]);

const SEQUENCES = [
  "0123456789",
  "abcdefghijklmnopqrstuvwxyz",
  "qwertyuiop",
  "asdfghjkl",
  "zxcvbnm",
  "qazwsxedc",
  "1qaz2wsx",
  "йцукенгшщзхъ",
  "фывапролджэ",
  "ячсмитьбю",
];

function isSequence(value: string): boolean {
  if (value.length < 4) return false;
  const reversed = value.split("").reverse().join("");
  return SEQUENCES.some(
    (row) => row.includes(value) || row.includes(reversed)
  );
}

function stripTrailingDigits(value: string): string {
  return value.replace(/[0-9]+$/, "");
}

export function passwordProblem(password: string, email = ""): PasswordProblem | null {
  if (password.length < 8) return "too_short";
  if (password.length > 200) return "too_long";

  const lower = password.toLowerCase();
  const local = email.toLowerCase().split("@")[0] ?? "";

  if (COMMON.has(lower)) return "too_common";
  const base = stripTrailingDigits(lower);
  if (base.length >= 4 && COMMON.has(base)) return "too_common";
  if (base.length >= 4 && COMMON.has(base + "1")) return "too_common";

  // The same character again and again: "aaaaaaaa", "11111111".
  if (/^(.)\1+$/.test(lower)) return "too_common";

  // Straight lines on the keyboard or in the alphabet: "12345678", "abcdefgh".
  if (/^[0-9]+$/.test(lower) && isSequence(lower)) return "too_simple";
  if (isSequence(lower)) return "too_simple";

  // The email name itself is not a password.
  if (local.length >= 4 && lower.includes(local)) return "too_common";

  // At least two kinds of characters: lower, upper, digit, symbol.
  const kinds =
    Number(/[a-zа-яёәіңғүұқөһ]/.test(lower)) +
    Number(/[A-ZА-ЯЁӘІҢҒҮҰҚӨҺ]/.test(password)) +
    Number(/[0-9]/.test(password)) +
    Number(/[^A-Za-zА-Яа-яЁёӘәІіҢңҒғҮүҰұҚқӨөҺһ0-9\s]/.test(password));
  if (kinds < 2) return "too_simple";

  return null;
}

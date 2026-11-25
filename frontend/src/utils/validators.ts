// Valida apenas o formato (não verifica se o e-mail/telefone realmente existem).

const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}


export function isValidPhone(value: string): boolean {
  let digits = value.replace(/[\s()\-+.]/g, "");
  if (!/^\d+$/.test(digits)) return false;
  if (digits.length > 11 && digits.startsWith("55")) digits = digits.slice(2);
  if (!/^[1-9][1-9]/.test(digits)) return false; // DDD válido: 11–99, sem zeros
  if (digits.length === 10) return /^[2-5]/.test(digits[2]); // fixo
  if (digits.length === 11) return digits[2] === "9"; // celular
  return false;
}

export const EMAIL_ERROR = "Informe um e-mail válido, como nome@exemplo.com.";
export const PHONE_ERROR = "Informe um telefone válido com DDD, como (16) 99999-9999.";

// Komunikaty dla błędów Supabase Auth. Żaden nie mówi, czy podany adres ma Konto.
import { RESEND_SECONDS } from "./pending-login";

export function sendCodeError(code: string | undefined): string {
  switch (code) {
    // Ten sam kod błędu oznacza też godzinowy limit e-maili całego serwisu, więc sam odstęp może nie wystarczyć.
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return `Kolejny kod można wysłać po ${RESEND_SECONDS} s. Jeśli to nie pomoże, spróbuj później.`;
    case "email_address_invalid":
    case "validation_failed":
      return "Podaj pełny adres, np. kasia@poczta.pl";
    default:
      return "Nie udało się wysłać kodu. Sprawdź połączenie i spróbuj ponownie.";
  }
}

export function verifyCodeError(code: string | undefined): string {
  switch (code) {
    // Supabase nie rozróżnia złego i wygasłego kodu
    case "otp_expired":
      return "Kod jest nieprawidłowy albo wygasł. Sprawdź cyfry lub wyślij nowy.";
    case "over_request_rate_limit":
      return "Za dużo prób. Odczekaj kilka minut i spróbuj ponownie.";
    default:
      return "Nie udało się sprawdzić kodu. Sprawdź połączenie i spróbuj ponownie.";
  }
}

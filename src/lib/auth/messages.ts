// Komunikaty dla błędów Supabase Auth. Żaden nie mówi, czy podany adres ma Konto.

export function sendCodeError(code: string | undefined): string {
  switch (code) {
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Nowy kod można wysłać najwcześniej po minucie. Spróbuj ponownie za chwilę.";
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

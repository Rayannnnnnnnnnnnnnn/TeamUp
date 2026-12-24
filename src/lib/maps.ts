type Place = { name: string | null; address: string; city: string };

/** Link „prowadź” do Map Google. Nazwę i adres wpisuje użytkownik, więc trafiają do linku zakodowane. */
export function directionsUrl({ name, address, city }: Place): string {
  const destination = [name, address, city].filter(Boolean).join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

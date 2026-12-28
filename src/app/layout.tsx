import type { Metadata } from "next";
import { Onest, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

// Fonty wg docs/design-system.md › Typografia. Każdy font wystawia zmienną CSS,
// a globals.css (@theme) mapuje ją na font-display / font-sans / font-clock i klasy type-*.
const onest = Onest({ subsets: ["latin", "latin-ext"], weight: ["500", "700"], variable: "--font-onest" });
const instrumentSans = Instrument_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-instrument-sans" });
const soniano = localFont({ src: "./fonts/SonianoSansUnicode-Regular.woff2", weight: "400", variable: "--font-soniano" });

export const metadata: Metadata = {
  // Podgląd linku wymaga pełnych adresów https, a w kodzie podajemy same ścieżki.
  metadataBase: new URL(siteUrl),
  title: "TeamUp",
  description: "Amatorskie Gry sportowe – zapisy, płatności, Lista rezerwowa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" data-theme="dark" className={`${onest.variable} ${instrumentSans.variable} ${soniano.variable}`}>
      <body>{children}</body>
    </html>
  );
}

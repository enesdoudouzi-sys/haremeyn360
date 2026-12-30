import type { Metadata } from "next";
import "./globals.css";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://zayora.com";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: { default: "ZAYORA | Culture, History & Travel", template: "%s | ZAYORA" },
  description: "Entdecke historische Orte, kulturelles Erbe und bedeutende Reiseziele. Lerne ihre Geschichten kennen und finde authentische Kulturreisen und lokale Reiseleiter.",
  applicationName: "ZAYORA",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "ZAYORA",
    title: "ZAYORA | Culture, History & Travel",
    description: "Kultur erleben. Geschichte verstehen. Die Welt entdecken.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="de"><body>{children}</body></html>;
}
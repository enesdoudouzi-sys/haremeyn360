import type { Metadata } from "next";
import "./globals.css";
const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://haremeyn360.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: { default: "HAREMEYN 360° | Kâbe ve Haremeyn Akademisi", template: "%s | HAREMEYN 360°" },
  description: "Kâbe tarihi, Haremeyn mirası, siyer ve hac-umre hazırlığı için kaynaklı öğrenme platformu.",
  applicationName: "HAREMEYN 360°",
  openGraph: { type: "website", locale: "tr_TR", siteName: "HAREMEYN 360°", title: "HAREMEYN 360°", description: "Haremeyn tarihi ve ibadet hazırlığı için öğrenme platformu." },
  robots: { index: true, follow: true }
};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="tr"><body>{children}</body></html>; }

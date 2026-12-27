import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "HAREMEYN 360° | Kâbe ve Haremeyn Akademisi", description: "Kâbe tarihi, ibadet hazırlığı ve Haremeyn öğrenme platformu." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="tr"><body>{children}</body></html>; }

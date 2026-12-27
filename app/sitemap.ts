import type { MetadataRoute } from "next";
import { modules } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "https://haremeyn360.vercel.app";
  const pages = ["", "/akademi", "/tarih", "/dualar", "/seyahat", ...modules.map((m) => `/akademi/${m.slug}`)];
  return pages.map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
}

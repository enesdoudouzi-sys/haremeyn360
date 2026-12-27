import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { duas } from "@/lib/content";
export const runtime = "nodejs";
export async function GET() {
  if (!process.env.DATABASE_URL) return NextResponse.json({ data: duas.map((d) => ({ slug: d.title.toLocaleLowerCase("tr").replaceAll(" ", "-"), title: d.title, arabic: d.arabic, transliteration: d.translit, translation: d.meaning, source: d.source })), source: "starter-content", databaseConfigured: false });
  try { const data = await prisma.dua.findMany({ where: { published: true }, orderBy: { title: "asc" } }); return NextResponse.json({ data, source: "database", databaseConfigured: true }); }
  catch { return NextResponse.json({ error: "Dualar şu anda alınamıyor." }, { status: 503 }); }
}

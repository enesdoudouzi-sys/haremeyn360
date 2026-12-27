import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { timeline } from "@/lib/content";
export const runtime = "nodejs";
export async function GET() {
  if (!process.env.DATABASE_URL) return NextResponse.json({ data: timeline.map((t, index) => ({ slug: `timeline-${index+1}`, period: t.tag, title: t.title, yearLabel: t.year, summary: t.text })), source: "starter-content", databaseConfigured: false });
  try { const data = await prisma.historicalEvent.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }); return NextResponse.json({ data, source: "database", databaseConfigured: true }); }
  catch { return NextResponse.json({ error: "Tarih içerikleri şu anda alınamıyor." }, { status: 503 }); }
}

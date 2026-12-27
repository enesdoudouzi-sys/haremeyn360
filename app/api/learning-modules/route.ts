import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { modules } from "@/lib/content";
import { courseQuerySchema } from "@/lib/validators";
export const runtime = "nodejs";
export async function GET(request: NextRequest) {
  const parsed = courseQuerySchema.safeParse({ category: request.nextUrl.searchParams.get("category") ?? undefined });
  if (!parsed.success) return NextResponse.json({ error: "Geçersiz filtre.", details: parsed.error.flatten() }, { status: 400 });
  if (!process.env.DATABASE_URL) {
    const data = parsed.data.category ? modules.filter((m) => m.kind === parsed.data.category) : modules;
    return NextResponse.json({ data, source: "starter-content", databaseConfigured: false });
  }
  try {
    const data = await prisma.course.findMany({ where: { published: true, ...(parsed.data.category ? { category: parsed.data.category } : {}) }, orderBy: { sortOrder: "asc" }, include: { lessons: { where: { published: true }, orderBy: { sortOrder: "asc" }, select: { id: true, slug: true, title: true, summary: true, sortOrder: true } } } });
    return NextResponse.json({ data, source: "database", databaseConfigured: true });
  } catch {
    return NextResponse.json({ error: "İçerikler şu anda alınamıyor." }, { status: 503 });
  }
}

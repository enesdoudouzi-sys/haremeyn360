import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, isSameOriginRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { progressSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
    const data = await prisma.progress.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      include: { lesson: { select: { id: true, slug: true, title: true, course: { select: { slug: true, title: true } } } } },
    });
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ error: "Lernfortschritt derzeit nicht verfügbar." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Fortschrittsdaten.", details: parsed.error.flatten() }, { status: 400 });

  try {
    const lesson = await prisma.lesson.findFirst({ where: { id: parsed.data.lessonId, published: true }, select: { id: true } });
    if (!lesson) return NextResponse.json({ error: "Lektion nicht gefunden." }, { status: 404 });

    const data = await prisma.progress.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
      create: { userId: user.id, lessonId: lesson.id, completed: parsed.data.completed, completedAt: parsed.data.completed ? new Date() : null },
      update: { completed: parsed.data.completed, completedAt: parsed.data.completed ? new Date() : null },
    });
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ error: "Lernfortschritt konnte nicht gespeichert werden." }, { status: 503 });
  }
}

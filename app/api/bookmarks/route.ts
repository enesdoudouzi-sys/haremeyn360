import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, isSameOriginRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { bookmarkSchema } from "@/lib/validators";

export const runtime = "nodejs";

async function targetExists(itemType: "LESSON" | "COURSE" | "DUA" | "HISTORY", itemId: string) {
  switch (itemType) {
    case "LESSON":
      return Boolean(await prisma.lesson.findFirst({ where: { id: itemId, published: true }, select: { id: true } }));
    case "COURSE":
      return Boolean(await prisma.course.findFirst({ where: { id: itemId, published: true }, select: { id: true } }));
    case "DUA":
      return Boolean(await prisma.dua.findFirst({ where: { id: itemId, published: true }, select: { id: true } }));
    case "HISTORY":
      return Boolean(await prisma.historicalEvent.findFirst({ where: { id: itemId, published: true }, select: { id: true } }));
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
    const data = await prisma.bookmark.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ error: "Lesezeichen derzeit nicht verfügbar." }, { status: 503 });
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
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Lesezeichendaten.", details: parsed.error.flatten() }, { status: 400 });

  try {
    if (!(await targetExists(parsed.data.itemType, parsed.data.itemId))) {
      return NextResponse.json({ error: "Inhalt nicht gefunden." }, { status: 404 });
    }
    const data = await prisma.bookmark.upsert({
      where: { userId_itemType_itemId: { userId: user.id, ...parsed.data } },
      create: { userId: user.id, ...parsed.data },
      update: {},
    });
    return NextResponse.json({ data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Lesezeichen konnte nicht gespeichert werden." }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Lesezeichendaten." }, { status: 400 });
  try {
    const result = await prisma.bookmark.deleteMany({ where: { userId: user.id, ...parsed.data } });
    return NextResponse.json({ success: true, deleted: result.count });
  } catch {
    return NextResponse.json({ error: "Lesezeichen konnte nicht entfernt werden." }, { status: 503 });
  }
}

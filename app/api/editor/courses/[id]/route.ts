import { NextRequest, NextResponse } from "next/server";
import { authorizeRoles } from "@/lib/authorization";
import { isSameOriginRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { editorCourseUpdateSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  const access = await authorizeRoles(["EDITOR", "ADMIN"]);
  if (access.response) return access.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  const parsed = editorCourseUpdateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Kursänderung.", details: parsed.error.flatten() }, { status: 400 });
  if (parsed.data.published !== undefined && access.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Nur Administratoren dürfen Kurse veröffentlichen." }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const course = await prisma.course.update({
      where: { id },
      data: parsed.data,
      select: { id: true, slug: true, title: true, category: true, description: true, level: true, published: true },
    });
    return NextResponse.json({ course });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2025") {
      return NextResponse.json({ error: "Kurs nicht gefunden." }, { status: 404 });
    }
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "Dieser Kurs-Slug ist bereits vergeben." }, { status: 409 });
    }
    return NextResponse.json({ error: "Kurs konnte nicht aktualisiert werden." }, { status: 503 });
  }
}

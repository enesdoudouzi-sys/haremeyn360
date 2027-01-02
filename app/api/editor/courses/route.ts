import { NextRequest, NextResponse } from "next/server";
import { authorizeRoles } from "@/lib/authorization";
import { isSameOriginRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { editorCourseCreateSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  const access = await authorizeRoles(["EDITOR", "ADMIN"]);
  if (access.response) return access.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  const parsed = editorCourseCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Kursdaten.", details: parsed.error.flatten() }, { status: 400 });

  try {
    const course = await prisma.course.create({
      data: { ...parsed.data, published: false },
      select: { id: true, slug: true, title: true, category: true, description: true, level: true, published: true },
    });
    return NextResponse.json({ course }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "Dieser Kurs-Slug ist bereits vergeben." }, { status: 409 });
    }
    return NextResponse.json({ error: "Kurs konnte nicht angelegt werden." }, { status: 503 });
  }
}

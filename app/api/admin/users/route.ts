import { NextRequest, NextResponse } from "next/server";
import { authorizeRoles } from "@/lib/authorization";
import { isSameOriginRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { roleUpdateSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function GET() {
  const access = await authorizeRoles(["ADMIN"]);
  if (access.response) return access.response;
  try {
    const users = await prisma.user.findMany({
      take: 100,
      orderBy: { createdAt: "desc" },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
    return NextResponse.json({ data: users });
  } catch {
    return NextResponse.json({ error: "Benutzerliste derzeit nicht verfügbar." }, { status: 503 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  const access = await authorizeRoles(["ADMIN"]);
  if (access.response) return access.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  const parsed = roleUpdateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Rollenänderung.", details: parsed.error.flatten() }, { status: 400 });

  try {
    const target = await prisma.user.findUnique({ where: { id: parsed.data.userId }, select: { id: true, role: true } });
    if (!target) return NextResponse.json({ error: "Benutzer nicht gefunden." }, { status: 404 });

    if (target.role === "ADMIN" && parsed.data.role !== "ADMIN") {
      const adminCount = await prisma.user.count({ where: { role: "ADMIN" } });
      if (adminCount <= 1) return NextResponse.json({ error: "Der letzte Administrator kann nicht herabgestuft werden." }, { status: 409 });
    }

    const user = await prisma.user.update({
      where: { id: target.id },
      data: { role: parsed.data.role },
      select: { id: true, email: true, name: true, role: true },
    });
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: "Rolle konnte nicht geändert werden." }, { status: 503 });
  }
}

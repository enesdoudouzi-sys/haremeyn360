import { hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { attachSessionCookie, createSession, isSameOriginRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Bitte E-Mail, Namen und ein Passwort mit mindestens 12 Zeichen prüfen.", details: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const passwordHash = await hash(parsed.data.password, 12);
    const user = await prisma.user.create({
      data: { email: parsed.data.email, name: parsed.data.name, passwordHash },
      select: { id: true, email: true, name: true, role: true },
    });
    const session = await createSession(user.id);
    const response = NextResponse.json({ user }, { status: 201 });
    attachSessionCookie(response, session.token, session.expiresAt);
    return response;
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "Für diese E-Mail-Adresse existiert bereits ein Konto." }, { status: 409 });
    }
    return NextResponse.json({ error: "Registrierung derzeit nicht möglich." }, { status: 503 });
  }
}

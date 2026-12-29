import { compare } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { attachSessionCookie, createSession, isSameOriginRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ungültige Anmeldedaten." }, { status: 400 });

  try {
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (!user?.passwordHash || !(await compare(parsed.data.password, user.passwordHash))) {
      return NextResponse.json({ error: "E-Mail-Adresse oder Passwort ist falsch." }, { status: 401 });
    }

    const session = await createSession(user.id);
    const response = NextResponse.json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
    attachSessionCookie(response, session.token, session.expiresAt);
    return response;
  } catch {
    return NextResponse.json({ error: "Anmeldung derzeit nicht möglich." }, { status: 503 });
  }
}

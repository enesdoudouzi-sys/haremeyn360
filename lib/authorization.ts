import { NextResponse } from "next/server";
import type { UserRole } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth";

export async function authorizeRoles(allowedRoles: readonly UserRole[]) {
  const user = await getCurrentUser();
  if (!user) {
    return { user: null, response: NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 }) };
  }
  if (!allowedRoles.includes(user.role)) {
    return { user: null, response: NextResponse.json({ error: "Keine Berechtigung." }, { status: 403 }) };
  }
  return { user, response: null };
}

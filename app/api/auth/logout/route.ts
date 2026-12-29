import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, isSameOriginRequest, revokeCurrentSession } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) return NextResponse.json({ error: "Ungültige Herkunft." }, { status: 403 });
  try {
    await revokeCurrentSession();
  } catch {
    // Clear the browser cookie even if the session store is temporarily unavailable.
  }
  const response = NextResponse.json({ success: true });
  clearSessionCookie(response);
  return response;
}

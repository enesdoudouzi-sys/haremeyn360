import { NextResponse } from "next/server";
import { clearSessionCookie, revokeCurrentSession } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST() {
  try {
    await revokeCurrentSession();
  } catch {
    // Clear the browser cookie even if the session store is temporarily unavailable.
  }
  const response = NextResponse.json({ success: true });
  clearSessionCookie(response);
  return response;
}

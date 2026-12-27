import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export const runtime = "nodejs";
export async function GET() {
  if (!process.env.DATABASE_URL) return NextResponse.json({ status: "degraded", service: "haremeyn360", database: "not_configured", timestamp: new Date().toISOString() }, { status: 200 });
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: "ok", service: "haremeyn360", database: "connected", timestamp: new Date().toISOString() });
  } catch {
    return NextResponse.json({ status: "degraded", service: "haremeyn360", database: "unreachable", timestamp: new Date().toISOString() }, { status: 503 });
  }
}

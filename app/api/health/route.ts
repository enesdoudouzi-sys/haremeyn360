import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET() {
  const databaseConfigured = Boolean(process.env.DATABASE_URL);
  return NextResponse.json({ status: "ok", service: "haremeyn360", database: databaseConfigured ? "configured" : "not_configured", timestamp: new Date().toISOString() }, { status: 200 });
}

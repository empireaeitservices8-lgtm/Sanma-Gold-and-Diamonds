import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";

export async function GET() {
  try {
    const pool = getDbPool();
    const [rows] = await pool.query("SELECT DATABASE() AS db, 1 AS ok");
    return NextResponse.json({ status: "connected", result: rows });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database connection failed";
    return NextResponse.json(
      { status: "error", message },
      { status: 500 }
    );
  }
}


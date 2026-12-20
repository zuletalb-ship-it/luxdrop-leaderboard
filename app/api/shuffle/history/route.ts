import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const databaseUrl = process.env.SHUFFLE_DB_DATABASE_URL;

  if (!databaseUrl) {
    return NextResponse.json(
      { error: "Missing database configuration" },
      { status: 500 }
    );
  }

  try {
    const sql = neon(databaseUrl);

    const history = await sql`
      SELECT
        competition_start,
        competition_end,
        players,
        prize_pool,
        finalized_at
      FROM shuffle_leaderboard_history
      ORDER BY competition_end DESC
      LIMIT 12
    `;

    return NextResponse.json({ history });
  } catch (error) {
    console.error("Shuffle history error:", error);

    return NextResponse.json(
      { error: "Unable to load Shuffle history" },
      { status: 500 }
    );
  }
}
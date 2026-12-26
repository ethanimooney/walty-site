import { NextResponse } from "next/server";
import { fetchWaltyScores } from "@/lib/walty-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const daysBackRaw = Number(searchParams.get("daysBack") ?? "14");
  const daysAheadRaw = Number(searchParams.get("daysAhead") ?? "14");

  const daysBack = Number.isInteger(daysBackRaw)
    ? Math.min(Math.max(daysBackRaw, 1), 14)
    : 14;
  const daysAhead = Number.isInteger(daysAheadRaw)
    ? Math.min(Math.max(daysAheadRaw, 1), 14)
    : 14;

  const data = await fetchWaltyScores(daysBack, daysAhead);

  if (!data) {
    return NextResponse.json(
      { error: "Unable to load live PWHL scores right now." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }

  const maxAge = data.hasLive ? 5 : 30;
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": `public, s-maxage=${maxAge}, stale-while-revalidate=${maxAge * 2}`,
    },
  });
}

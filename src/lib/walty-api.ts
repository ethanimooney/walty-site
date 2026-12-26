export interface TeamSummary {
  id: number;
  code: string;
  city: string;
  nickname: string;
  fullName: string;
  conference: "Eastern" | "Western";
  primaryHex: string;
  accentHex: string;
  logoURL: string;
  score: number;
  record: string;
}

export interface ScoreboardGame {
  id: string;
  seasonId: string;
  isPreseason: boolean;
  isPlayoff?: boolean;
  officialFinal?: boolean;
  date: string;
  isoStart: string;
  status: "live" | "upcoming" | "final";
  statusLabel: string;
  period: string;
  clock: string;
  intermission: boolean;
  venue: string;
  broadcast: string;
  home: TeamSummary;
  away: TeamSummary;
  pointsNote: string | null;
}

export interface ScoresResponse {
  seasonId: string;
  isPlayoffsActive: boolean;
  hasLive: boolean;
  fetchedAt: string;
  games: ScoreboardGame[];
}

export const PWHL_TEAMS = [
  { code: "BOS", name: "Boston Fleet", primary: "#153F36", accent: "#B3E2D8" },
  { code: "MIN", name: "Minnesota Frost", primary: "#3B1F8E", accent: "#C4B5FD" },
  { code: "MTL", name: "Montréal Victoire", primary: "#852734", accent: "#E2D4C4" },
  { code: "NY", name: "New York Sirens", primary: "#009B95", accent: "#EB8B04" },
  { code: "OTT", name: "Ottawa Charge", primary: "#A51B2F", accent: "#FDB81E" },
  { code: "TOR", name: "Toronto Sceptres", primary: "#1D63B8", accent: "#FFB81C" },
  { code: "SEA", name: "Seattle Torrent", primary: "#1B4D4B", accent: "#7DD3FC" },
  { code: "VAN", name: "Vancouver Goldeneyes", primary: "#1B3B6F", accent: "#E5A95C" },
  { code: "DET", name: "Detroit Clutch", primary: "#B91C1C", accent: "#E4E4E7" },
  { code: "HAM", name: "Hamilton Havoc", primary: "#9A3412", accent: "#FDBA74" },
  { code: "VGS", name: "Vegas Vanguards", primary: "#B45309", accent: "#FDE68A" },
  { code: "SJ", name: "San Jose Sea Lions", primary: "#0E5A8A", accent: "#7DD3FC" },
] as const;

const WALTY_API_BASE = "https://walty-api-navy.vercel.app";

export async function fetchWaltyScores(
  daysBack = 14,
  daysAhead = 14
): Promise<ScoresResponse | null> {
  try {
    const url = new URL("/api/scores", WALTY_API_BASE);
    url.searchParams.set("daysBack", String(daysBack));
    url.searchParams.set("daysAhead", String(daysAhead));

    const res = await fetch(url.toString(), {
      headers: {
        "x-walty-client": "ios",
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as ScoresResponse;
    if (!Array.isArray(data.games)) return null;
    return data;
  } catch {
    return null;
  }
}

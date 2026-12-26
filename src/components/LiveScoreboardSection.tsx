import { fetchWaltyScores } from "@/lib/walty-api";
import { LiveScoreboard } from "./LiveScoreboard";

export async function LiveScoreboardSection() {
  const initialData = await fetchWaltyScores(14, 14);
  return <LiveScoreboard initialData={initialData} />;
}

export function ScoreboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-72 animate-pulse rounded-2xl bg-white/[0.05]" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="glass-card h-44 animate-pulse rounded-3xl p-5"
          />
        ))}
      </div>
    </div>
  );
}

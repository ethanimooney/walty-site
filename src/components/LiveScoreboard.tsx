"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import type { ScoreboardGame, ScoresResponse } from "@/lib/walty-api";

type FilterTab = "all" | "live" | "upcoming" | "final";

function formatGameDate(isoStart: string, fallbackDate: string): string {
  const parsed = new Date(isoStart);
  if (Number.isNaN(parsed.getTime())) return fallbackDate;
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

function formatGameTime(isoStart: string): string {
  const parsed = new Date(isoStart);
  if (Number.isNaN(parsed.getTime())) return "TBD";
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}

function formatUpdatedAt(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}

export function LiveScoreboard({
  initialData,
}: {
  initialData: ScoresResponse | null;
}) {
  const [data, setData] = useState<ScoresResponse | null>(initialData);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [spoilerFree, setSpoilerFree] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/scores?daysBack=14&daysAhead=14", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to refresh scores");
      const json = (await res.json()) as ScoresResponse;
      setData(json);
      setError(null);
    } catch {
      setError("Live feed temporarily unavailable. Showing cached state.");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (data) return;
    let cancelled = false;
    fetch("/api/scores?daysBack=14&daysAhead=14", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load scores");
        return res.json() as Promise<ScoresResponse>;
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Live feed temporarily unavailable. Showing cached state.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [data]);

  useEffect(() => {
    if (!data?.hasLive) return;
    const id = window.setInterval(() => {
      void refresh();
    }, 30_000);
    return () => window.clearInterval(id);
  }, [data?.hasLive, refresh]);

  const counts = useMemo(() => {
    const games = data?.games ?? [];
    return {
      all: games.length,
      live: games.filter((g) => g.status === "live").length,
      upcoming: games.filter((g) => g.status === "upcoming").length,
      final: games.filter((g) => g.status === "final").length,
    };
  }, [data?.games]);

  const visibleGames = useMemo(() => {
    const games = data?.games ?? [];
    let list: ScoreboardGame[];
    if (filter === "all") {
      // Prioritize live first, then upcoming (soonest), then most recent finals
      const live = games.filter((g) => g.status === "live");
      const upcoming = games.filter((g) => g.status === "upcoming");
      const finals = games
        .filter((g) => g.status === "final")
        .slice()
        .reverse();
      list = [...live, ...upcoming, ...finals];
    } else if (filter === "final") {
      list = games
        .filter((g) => g.status === "final")
        .slice()
        .reverse();
    } else {
      list = games.filter((g) => g.status === filter);
    }
    return list.slice(0, 6);
  }, [data?.games, filter]);

  const tabs: Array<{ id: FilterTab; label: string; count: number }> = [
    { id: "all", label: "Featured", count: counts.all },
    { id: "live", label: "Live", count: counts.live },
    { id: "upcoming", label: "Upcoming", count: counts.upcoming },
    { id: "final", label: "Final", count: counts.final },
  ];

  return (
    <div className="space-y-6">
      {/* Controls bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter PWHL games"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1"
        >
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "bg-white text-[#0A0C11] shadow-sm"
                    : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {tab.id === "live" && tab.count > 0 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF453A] animate-pulse-live" />
                )}
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? "text-zinc-600" : "text-zinc-500"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Spoiler-free toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={spoilerFree}
            onClick={() => setSpoilerFree((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              spoilerFree
                ? "border-[#FF453A]/50 bg-[#FF453A]/15 text-[#FF8A80]"
                : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/20 hover:text-white"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                spoilerFree ? "bg-[#FF453A]" : "bg-zinc-500"
              }`}
            />
            <span>Spoiler-Free {spoilerFree ? "On" : "Off"}</span>
          </button>

          {/* Refresh button */}
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:text-white disabled:opacity-50"
          >
            <svg
              aria-hidden="true"
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
            <span>{refreshing ? "Updating" : "Refresh"}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
          {error}
        </div>
      )}

      {/* Game Cards Grid */}
      {visibleGames.length === 0 ? (
        <div className="glass-card rounded-3xl px-6 py-12 text-center">
          <p className="text-sm font-medium text-zinc-300">
            No {filter === "all" ? "" : `${filter} `}PWHL games in the current
            14-day window.
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Switch tabs above or open the Walty iOS app for the full season
            schedule.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleGames.map((game) => (
            <GameCard key={game.id} game={game} spoilerFree={spoilerFree} />
          ))}
        </div>
      )}

      {/* Feed metadata footer */}
      <div className="flex flex-col items-start justify-between gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              data?.hasLive
                ? "bg-[#FF453A] animate-pulse-live"
                : "bg-emerald-400/80"
            }`}
          />
          <span>
            Live PWHL scores
            {data?.fetchedAt ? ` · Updated ${formatUpdatedAt(data.fetchedAt)}` : ""}
          </span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          Official PWHL Feed
        </span>
      </div>
    </div>
  );
}

function GameCard({
  game,
  spoilerFree,
}: {
  game: ScoreboardGame;
  spoilerFree: boolean;
}) {
  const isLive = game.status === "live";
  const isFinal = game.status === "final";
  const isUpcoming = game.status === "upcoming";

  const awayWon = isFinal && game.away.score > game.home.score;
  const homeWon = isFinal && game.home.score > game.away.score;

  const winnerHex = spoilerFree
    ? null
    : awayWon
      ? game.away.primaryHex
      : homeWon
        ? game.home.primaryHex
        : isLive
          ? "#FF453A"
          : null;

  return (
    <article className="glass-card glass-card-interactive relative overflow-hidden rounded-3xl p-5">
      {/* Subtle winner / live ambient glow */}
      {winnerHex && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl"
          style={{ backgroundColor: winnerHex }}
        />
      )}

      {/* Top row: status + date */}
      <div className="relative flex items-center justify-between gap-2">
        {isLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF453A]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FF6961] tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF453A] animate-pulse-live" />
            {game.statusLabel || `P${game.period} ${game.clock}`}
          </span>
        ) : isFinal ? (
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-zinc-200">
            {spoilerFree ? "FINAL" : game.statusLabel}
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-300 tabular-nums">
            {formatGameTime(game.isoStart)}
          </span>
        )}

        <span className="font-mono text-[11px] text-zinc-500">
          {formatGameDate(game.isoStart, game.date)}
        </span>
      </div>

      {/* Teams & Scores */}
      <div className="relative mt-4 space-y-3">
        <TeamRow
          team={game.away}
          isWinner={awayWon}
          isDimmed={homeWon}
          showScore={!isUpcoming}
          spoilerFree={spoilerFree}
        />
        <TeamRow
          team={game.home}
          isWinner={homeWon}
          isDimmed={awayWon}
          showScore={!isUpcoming}
          spoilerFree={spoilerFree}
        />
      </div>

      {/* Bottom metadata: venue, broadcast, pointsNote */}
      <div className="relative mt-4 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-[11px] text-zinc-500">
        <span className="truncate" title={game.venue}>
          {game.venue.split("|")[0]?.trim() || game.broadcast}
        </span>

        {!spoilerFree && game.pointsNote ? (
          <span className="shrink-0 rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-300">
            {game.pointsNote}
          </span>
        ) : game.broadcast ? (
          <span className="shrink-0 truncate font-mono text-[10px] text-zinc-400">
            {game.broadcast}
          </span>
        ) : null}
      </div>
    </article>
  );
}

function TeamRow({
  team,
  isWinner,
  isDimmed,
  showScore,
  spoilerFree,
}: {
  team: ScoreboardGame["home"];
  isWinner: boolean;
  isDimmed: boolean;
  showScore: boolean;
  spoilerFree: boolean;
}) {
  const dimmed = !spoilerFree && isDimmed;
  return (
    <div
      className={`flex items-center justify-between gap-3 transition-opacity ${
        dimmed ? "opacity-55" : "opacity-100"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10"
          style={{ backgroundColor: `${team.primaryHex}33` }}
        >
          {team.logoURL ? (
            <Image
              src={team.logoURL}
              alt={`${team.fullName} logo`}
              width={26}
              height={26}
              className="h-6.5 w-6.5 object-contain"
              unoptimized
            />
          ) : (
            <span className="font-mono text-[10px] font-bold text-white">
              {team.code}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-semibold text-white">
              {team.city} {team.nickname}
            </p>
            {!spoilerFree && isWinner && (
              <span
                aria-label="Winner"
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: team.accentHex || "#FFFFFF" }}
              />
            )}
          </div>
          <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
            {team.record}
          </p>
        </div>
      </div>

      <div className="shrink-0 font-mono text-2xl font-bold tabular-nums text-white">
        {!showScore ? (
          <span className="text-sm font-normal text-zinc-600">—</span>
        ) : spoilerFree ? (
          <span className="text-base tracking-widest text-zinc-500">••</span>
        ) : (
          team.score
        )}
      </div>
    </div>
  );
}

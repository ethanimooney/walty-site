"use client";

import { useState } from "react";

export function HeroDevicePreview() {
  const [spoilerFree, setSpoilerFree] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Subtle ambient glow behind device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[48px] opacity-60 blur-3xl transition-all duration-500"
        style={{
          background: spoilerFree
            ? "radial-gradient(circle at 50% 35%, rgba(148, 163, 184, 0.16), transparent 70%)"
            : "radial-gradient(circle at 30% 30%, rgba(133, 39, 52, 0.34), transparent 60%), radial-gradient(circle at 75% 65%, rgba(29, 99, 184, 0.30), transparent 60%)",
        }}
      />

      {/* iPhone Hardware Frame */}
      <div className="relative rounded-[44px] border border-white/15 bg-[#0D1016] p-3 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.06]">
        {/* Inner screen */}
        <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-b from-[#131722] via-[#0E1118] to-[#0A0C11] px-4 pb-5 pt-3">
          {/* Dynamic Island Live Activity */}
          <div className="mx-auto mb-5 flex items-center justify-between rounded-full bg-black px-3.5 py-2 ring-1 ring-white/10 shadow-lg">
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: spoilerFree ? "#64748B" : "#852734" }}
              />
              <span className="font-mono text-[11px] font-semibold tracking-tight text-white">
                MTL
              </span>
              <span className="font-mono text-xs font-bold tabular-nums text-white">
                {spoilerFree ? "•" : "3"}
              </span>
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-[#FF453A]/15 px-2 py-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF453A] animate-pulse-live" />
              <span className="font-mono text-[10px] font-semibold text-[#FF6961] tabular-nums">
                3RD 04:18
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold tabular-nums text-white">
                {spoilerFree ? "•" : "2"}
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-tight text-white">
                TOR
              </span>
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: spoilerFree ? "#64748B" : "#1D63B8" }}
              />
            </div>
          </div>

          {/* Lock Screen / Game Center Glass Card */}
          <div className="glass-card rounded-3xl p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FF6961]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF453A] animate-pulse-live" />
                Live Activity · PP
              </span>
              <span className="font-mono text-[10px] text-zinc-400">
                Place Bell
              </span>
            </div>

            {/* Scoreboard Row */}
            <div className="mt-4 grid grid-cols-3 items-center gap-2 text-center">
              <div>
                <div
                  className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 font-mono text-xs font-bold text-white"
                  style={{
                    background: spoilerFree
                      ? "rgba(255,255,255,0.06)"
                      : "linear-gradient(135deg, #852734, #591620)",
                  }}
                >
                  MTL
                </div>
                <p className="mt-1.5 text-xs font-medium text-zinc-200">
                  Victoire
                </p>
                <p className="font-mono text-[10px] text-zinc-500">12-4-2</p>
              </div>

              <div>
                <div className="flex items-center justify-center gap-2 font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                  <span>{spoilerFree ? "—" : "3"}</span>
                  <span className="text-lg text-zinc-600">:</span>
                  <span className={spoilerFree ? "" : "text-zinc-400"}>
                    {spoilerFree ? "—" : "2"}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] font-medium text-zinc-300 tabular-nums">
                  3RD · 04:18
                </p>
              </div>

              <div>
                <div
                  className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 font-mono text-xs font-bold text-white"
                  style={{
                    background: spoilerFree
                      ? "rgba(255,255,255,0.06)"
                      : "linear-gradient(135deg, #1D63B8, #123E75)",
                  }}
                >
                  TOR
                </div>
                <p className="mt-1.5 text-xs font-medium text-zinc-200">
                  Sceptres
                </p>
                <p className="font-mono text-[10px] text-zinc-500">10-6-1</p>
              </div>
            </div>

            {/* Jailbreak Alert Pill */}
            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
              {spoilerFree ? (
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Spoiler-Free Mode active</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Scores Hidden
                  </span>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-[#FF453A]/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FF6961]">
                        Jailbreak
                      </span>
                      <span className="text-xs font-semibold text-white">
                        SHG · Penalty Released
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-400">
                      Shorthanded goal wiped the 2:00 minor in the 3rd
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
                    11:42
                  </span>
                </div>
              )}
            </div>

            {/* Mini xG / Win Prob bar */}
            <div className="mt-3.5 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <span>xG {spoilerFree ? "— · —" : "2.84 vs 2.19"}</span>
                <span>{spoilerFree ? "Hidden" : "MTL 74% Win"}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: spoilerFree ? "50%" : "74%",
                    background: spoilerFree
                      ? "rgba(255,255,255,0.22)"
                      : "linear-gradient(90deg, #A33140, #FF453A)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Spoiler-Free Toggle Demo */}
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
            <div>
              <p className="text-xs font-medium text-white">
                Try Spoiler-Free Mode
              </p>
              <p className="text-[11px] text-zinc-400">
                Masks scores &amp; winner tints everywhere
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={spoilerFree}
              aria-label="Toggle Spoiler-Free Mode preview"
              onClick={() => setSpoilerFree((v) => !v)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF453A] ${
                spoilerFree ? "bg-[#FF453A]" : "bg-white/15"
              }`}
            >
              <span
                className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
                  spoilerFree ? "translate-x-5.5" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

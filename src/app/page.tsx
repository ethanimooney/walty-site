import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroDevicePreview } from "@/components/HeroDevicePreview";
import {
  LiveScoreboardSection,
  ScoreboardSkeleton,
} from "@/components/LiveScoreboardSection";
import { TestFlightSignup } from "@/components/TestFlightSignup";

const PWHL_FEATURES = [
  {
    eyebrow: "Alerts",
    title: "Jailbreak & live game alerts",
    description:
      "Get notified for puck drop, goals, shorthanded Jailbreaks that end a 2-minute penalty, close games, shootouts, and finals.",
    accent: "#FF453A",
  },
  {
    eyebrow: "Standings",
    title: "Playoff & Gold Plan odds",
    description:
      "Full support for PWHL's 3-2-1-0 points system and Gold Plan draft order, with playoff and draft odds updated after every game.",
    accent: "#FDB81E",
  },
  {
    eyebrow: "Stats",
    title: "Shot maps, expected goals & shot speed",
    description:
      "See where every shot came from on the ice, expected goals, win probability charts, and shot speeds for every game.",
    accent: "#7DD3FC",
  },
  {
    eyebrow: "Spoiler-Free",
    title: "Hide scores everywhere",
    description:
      "Watching on delay? Flip one switch to hide scores, winner highlights, shootout results, and VoiceOver score readouts across iPhone, Widgets, Watch, and Calendar.",
    accent: "#C4B5FD",
  },
  {
    eyebrow: "Game Notes",
    title: "Quick previews & recaps",
    description:
      "Short pre-game previews and post-game summaries generated right on your iPhone with Apple Intelligence.",
    accent: "#B3E2D8",
  },
  {
    eyebrow: "Game Day",
    title: "Weather, maps & Calendar sync",
    description:
      "Add your favorite teams to Apple Calendar, check arena weather before you head out, see where to watch, and open directions in Apple or Google Maps.",
    accent: "#FDBA74",
  },
];

const ECOSYSTEM_ITEMS = [
  {
    tag: "Live Activities",
    title: "Lock Screen & Dynamic Island",
    description:
      "Follow the clock, period, power plays, empty-net situations, and shootout rounds right on your Lock Screen and Dynamic Island.",
  },
  {
    tag: "Widgets",
    title: "Home, Lock & Control Center",
    description:
      "Glance at today's games and standings from your Home Screen, or jump straight into Walty from Control Center and Spotlight.",
  },
  {
    tag: "Apple Watch",
    title: "Watch app & complications",
    description:
      "Check live scores and upcoming games from your wrist with watch face complications that respect your Spoiler-Free setting.",
  },
  {
    tag: "iPhone Duo",
    title: "Dual-pane layouts",
    description:
      "Browse the scoreboard on one side and open a game, box score, or standings right next to it on iPhone Duo.",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              PWHL scores, stats, and Live Activities.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Follow every PWHL game on iPhone and Apple Watch with Lock Screen
              Live Activities, Jailbreak alerts, standings and Gold Plan odds,
              shot maps, and a Spoiler-Free mode that hides scores everywhere.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="#download"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF453A] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(255,69,58,0.65)] transition hover:bg-[#F63D2E]"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
                </svg>
                <span>Join TestFlight Beta</span>
              </Link>

              <Link
                href="#scores"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:text-white"
              >
                <span>Live Scoreboard</span>
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroDevicePreview />
          </div>
        </div>
      </section>

      {/* LIVE SCOREBOARD PREVIEW */}
      <section
        id="scores"
        className="scroll-mt-20 border-y border-white/[0.06] bg-white/[0.015] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6961]">
                Scoreboard
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Recent &amp; upcoming games
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Live scores, schedules, and where to watch across the league.
            </p>
          </div>

          <Suspense fallback={<ScoreboardSkeleton />}>
            <LiveScoreboardSection />
          </Suspense>
        </div>
      </section>

      {/* PWHL-NATIVE FEATURES */}
      <section
        id="features"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6961]">
            Features
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Made for how the PWHL actually works.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Most sports apps miss the details that make PWHL hockey different.
            Walty handles them out of the box.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PWHL_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="glass-card glass-card-interactive relative overflow-hidden rounded-3xl p-6"
            >
              <div
                aria-hidden="true"
                className="mb-4 flex items-center gap-2"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: feature.accent }}
                />
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  {feature.eyebrow}
                </span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DEVICES */}
      <section
        id="ecosystem"
        className="scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6961]">
                Across Your Devices
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Live Activities, Widgets, Watch, and iPhone Duo.
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Check games from your Lock Screen, Home Screen, wrist, or
              side-by-side on iPhone Duo, with iCloud sync and VoiceOver
              support.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECOSYSTEM_ITEMS.map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-3xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                    {item.tag}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTFLIGHT SIGNUP CTA */}
      <section
        id="download"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 pb-20 pt-4 sm:px-6 sm:pb-28 lg:px-8"
      >
        <div className="glass-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#FF453A]/12 to-transparent"
          />
          <div className="relative mx-auto flex max-w-xl flex-col items-center">
            <Image
              src="/walty-icon.svg"
              alt="Walty app icon"
              width={72}
              height={72}
              className="rounded-[18px] ring-1 ring-white/15 shadow-2xl"
            />
            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Try Walty on TestFlight.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              For iPhone (iOS 26+) and Apple Watch (watchOS 26+). No ads and no
              tracking. Sign up below to get a TestFlight beta invite.
            </p>

            <TestFlightSignup />
          </div>
        </div>
      </section>
    </div>
  );
}

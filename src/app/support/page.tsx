import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support & FAQ",
  description:
    "Get help with Walty for iPhone and Apple Watch: Live Activities, Spoiler-Free mode, Jailbreak alerts, Gold Plan odds, and Calendar sync.",
};

const FAQS = [
  {
    q: "How do Live Activities and Dynamic Island updates work?",
    a: "Tap the Live Activity button on any live or upcoming game in Walty. Updates are pushed to your iPhone every minute during live play, including the clock, period, power plays, empty-net situations, and shootout rounds, then end automatically once the game is officially final.",
  },
  {
    q: "What does Spoiler-Free mode hide?",
    a: "When Spoiler-Free mode is turned on in Settings, Walty hides scores, winner highlights, team-color winner glows, points notes, shootout results, and VoiceOver score readouts across iPhone, Home and Lock Screen Widgets, Live Activities, Calendar event titles, Apple Watch, and Watch complications.",
  },
  {
    q: "What is a PWHL Jailbreak goal?",
    a: "Under PWHL rules, when a shorthanded team scores while serving a 2-minute minor penalty, the penalized player is immediately released from the box and the penalty ends. Walty automatically highlights Jailbreak goals in play-by-play, leaderboards, and push alerts.",
  },
  {
    q: "How are standings and Gold Plan odds calculated?",
    a: "The PWHL awards 3 points for a regulation win, 2 for an overtime or shootout win, 1 for an overtime or shootout loss, and 0 for a regulation loss. Once a team is eliminated from playoff contention, points earned afterward count toward the Gold Plan for the #1 draft pick. Walty simulates the rest of the season 2,500 times to estimate playoff and Gold Plan odds.",
  },
  {
    q: "Why didn't a game immediately mark as official final at 00:00?",
    a: "Walty marks decided games as final right at 00:00 so you aren't stuck waiting on scorer delays, while waiting for official league confirmation before finalizing stats and ending Live Activities. If a buzzer-beater review changes the outcome, it updates cleanly.",
  },
  {
    q: "Where does Walty get its stats, shot maps, and weather?",
    a: "Schedules, live scores, and box scores come from official PWHL feeds. Shot locations, expected goals, and shot speeds come from SportsDataverse (CC BY 4.0). Arena weather comes from Apple Weather.",
  },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6961]">
          Support &amp; FAQ
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          How can we help?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Answers to common questions about Walty on iPhone, Widgets, Live
          Activities, and Apple Watch.
        </p>
      </div>

      {/* Quick Contact Card */}
      <div className="glass-card mb-12 rounded-3xl p-6">
        <h2 className="text-base font-semibold text-white">
          Need help or found a bug?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Report a score mismatch, Live Activity issue, or feature request on
          GitHub with your iOS version and the game you were watching.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/ethanimooney/walty/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0A0C11] transition hover:bg-zinc-200 sm:text-sm"
          >
            Open a GitHub Issue
          </a>
          <Link
            href="/privacy"
            className="glass-pill inline-flex items-center rounded-full px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/20 hover:text-white sm:text-sm"
          >
            Read Privacy Policy
          </Link>
        </div>
      </div>

      {/* FAQ List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">
          Frequently Asked Questions
        </h2>
        {FAQS.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 transition hover:border-white/[0.15]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white sm:text-base">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-lg text-zinc-400 transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}

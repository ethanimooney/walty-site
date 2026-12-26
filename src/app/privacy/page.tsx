import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Walty handles your data across iPhone, Widgets, Live Activities, and Apple Watch. No ads and no third-party tracking.",
};

const DATA_SUMMARY = [
  {
    category: "Favorite Teams & Preferences",
    storage: "On your device & your private iCloud account",
    purpose:
      "Keeps your favorite teams, Spoiler-Free mode, and alert settings in sync across your Apple devices.",
  },
  {
    category: "Sign in with Apple",
    storage: "Managed by Apple",
    purpose:
      "Optional sign-in for syncing your preferences across devices. Walty never sells or shares your Apple Account.",
  },
  {
    category: "Push Notifications & Live Activities",
    storage: "Temporary notification token on Walty's server",
    purpose:
      "Used only to send the Live Activity updates and game alerts you turn on. Deleted as soon as you turn alerts off or the game ends.",
  },
  {
    category: "Calendar Access (Optional)",
    storage: "Your Apple Calendar only",
    purpose:
      "Adds PWHL games to a dedicated calendar when you turn on Calendar Sync. Walty does not read your other calendar events.",
  },
  {
    category: "Arena Weather",
    storage: "Arena address only (never your location)",
    purpose:
      "Checks game-day weather for the rink using the arena's public location.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF6961]">
          Privacy Policy
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-zinc-400">
          Effective Date: December 25, 2026 · Applies to Walty for iPhone,
          Apple Watch, Widgets, Live Activities, and this website.
        </p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-zinc-300">
        <section className="glass-card rounded-3xl p-6">
          <h2 className="text-base font-semibold text-white">
            The Short Version
          </h2>
          <p className="mt-2 text-zinc-400">
            Walty has no ads, no third-party tracking, and no data brokers. We
            only use the minimum information needed to deliver live PWHL scores,
            Live Activities, and the alerts you choose to turn on.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">
            1. What Data Walty Uses
          </h2>
          <div className="mt-4 space-y-3">
            {DATA_SUMMARY.map((item) => (
              <div
                key={item.category}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="font-semibold text-white">{item.category}</h3>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {item.storage}
                  </span>
                </div>
                <p className="mt-1.5 text-zinc-400">{item.purpose}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">
            2. Live Activities &amp; Push Notifications
          </h2>
          <p className="mt-2 text-zinc-400">
            When you start a Live Activity or turn on game alerts (puck drop,
            goals, Jailbreaks, close games, shootouts, or finals), Apple
            generates a temporary notification token for your device. Walty uses
            it solely to push live updates for the games and teams you picked.
            Tokens expire after a game finishes or are deleted immediately when
            you turn alerts off.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">
            3. Game Notes &amp; Location
          </h2>
          <p className="mt-2 text-zinc-400">
            Walty&apos;s game previews and recaps are generated right on your
            iPhone using Apple Intelligence. Walty never asks for your location.
            Arena weather is looked up using each PWHL arena&apos;s public
            coordinates.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">
            4. TestFlight Signups &amp; Server Logs
          </h2>
          <p className="mt-2 text-zinc-400">
            If you sign up for the TestFlight beta on this website, your email
            is used only to send you a TestFlight invite. Standard short-lived
            server logs are kept only to keep the service reliable and block
            abuse, never to profile users.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">
            5. Data Deletion &amp; Contact
          </h2>
          <p className="mt-2 text-zinc-400">
            You can clear your preferences anytime in Walty Settings or iOS
            Settings, and disable notifications to remove your push token. If
            you have any questions or want your TestFlight signup email removed,
            reach out via our{" "}
            <Link
              href="/support"
              className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              Support page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

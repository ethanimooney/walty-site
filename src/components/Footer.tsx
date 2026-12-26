import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#080A0E]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/walty-icon.svg"
                alt="Walty app icon"
                width={28}
                height={28}
                className="rounded-[7px] ring-1 ring-white/15"
              />
              <span className="text-base font-semibold tracking-tight text-white">
                Walty
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              PWHL scores, stats, and Live Activities for iPhone, Widgets, and
              Apple Watch.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Unofficial community project. Not affiliated with or endorsed by
              the Professional Women&apos;s Hockey League (PWHL).
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Product
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/#scores" className="transition hover:text-white">
                  Live Scoreboard
                </Link>
              </li>
              <li>
                <Link href="/#features" className="transition hover:text-white">
                  PWHL Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#ecosystem"
                  className="transition hover:text-white"
                >
                  Devices
                </Link>
              </li>
              <li>
                <Link href="/support" className="transition hover:text-white">
                  Support &amp; FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Data Attribution
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>
                Official league stats &amp; schedules: PWHL / HockeyTech
              </li>
              <li>
                Shot maps, xG &amp; roster metadata: SportsDataverse (CC BY 4.0)
              </li>
              <li>Arena weather: Apple WeatherKit &amp; Open-Meteo</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 Walty. Built for PWHL fans.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition hover:text-zinc-300">
              Privacy
            </Link>
            <Link href="/support" className="transition hover:text-zinc-300">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

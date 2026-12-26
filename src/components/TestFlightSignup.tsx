"use client";

import { useState, type FormEvent } from "react";

const TESTFLIGHT_URL = process.env.NEXT_PUBLIC_TESTFLIGHT_URL;

export function TestFlightSignup() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/testflight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, website }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setMessage(
        json.message ?? "You're on the list. We'll send your TestFlight invite soon."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Couldn't submit right now. Please try again.");
    }
  }

  return (
    <div className="mt-7 w-full max-w-md">
      {TESTFLIGHT_URL && (
        <div className="mb-4">
          <a
            href={TESTFLIGHT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0C11] transition hover:bg-zinc-200"
          >
            <span>Open in TestFlight</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}

      {status === "success" ? (
        <div
          role="status"
          className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200"
        >
          {message}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="testflight-email" className="sr-only">
            Email address for TestFlight invite
          </label>
          {/* Honeypot field */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />
          <input
            id="testflight-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === "submitting"}
            className="h-11 flex-1 rounded-full border border-white/15 bg-white/[0.06] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-white/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF453A] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="h-11 shrink-0 cursor-pointer rounded-full bg-white px-5 text-sm font-semibold text-[#0A0C11] transition hover:bg-zinc-200 disabled:opacity-60"
          >
            {status === "submitting" ? "Joining..." : "Join TestFlight"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p role="alert" className="mt-2.5 text-xs text-[#FF8A80]">
          {message}
        </p>
      )}

      <p className="mt-3 text-xs text-zinc-500">
        We&apos;ll only use your email to send your Apple TestFlight invite.
      </p>
    </div>
  );
}

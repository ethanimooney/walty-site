import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { email?: unknown; website?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; website?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions without storing
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "You're on the list. We'll send your TestFlight invite soon.",
    });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.TESTFLIGHT_SIGNUP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "walty-site",
          submittedAt: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Couldn't save your signup right now. Please try again." },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Couldn't save your signup right now. Please try again." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    message: "You're on the list. We'll send your TestFlight invite soon.",
  });
}

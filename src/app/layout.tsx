import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0A0C11",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://walty.hockey"
  ),
  title: {
    default: "Walty — PWHL Scores, Stats & Live Activities for iOS",
    template: "%s — Walty",
  },
  description:
    "PWHL scores, stats, and Live Activities for iPhone and Apple Watch. Includes Jailbreak alerts, Gold Plan odds, shot maps, and Spoiler-Free mode.",
  keywords: [
    "PWHL",
    "Walty",
    "women's hockey",
    "PWHL scores",
    "Live Activities",
    "Dynamic Island",
    "Apple Watch",
    "hockey analytics",
    "Gold Plan",
    "Jailbreak goal",
  ],
  openGraph: {
    title: "Walty — PWHL Scores, Stats & Live Activities",
    description:
      "PWHL scores, stats, and Live Activities for iPhone, Widgets, Dynamic Island, and Apple Watch.",
    type: "website",
    siteName: "Walty",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Walty — PWHL Scores, Stats & Live Activities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Walty — PWHL Scores & Stats for iOS",
    description:
      "Live Activities, Jailbreak alerts, Gold Plan odds, shot maps, and Spoiler-Free mode for the PWHL.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#FF453A]/30 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

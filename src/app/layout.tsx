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
  icons: {
    icon: [
      { url: "/walty-icon.svg", type: "image/svg+xml" },
      { url: "/walty-icon-1024.png", sizes: "1024x1024", type: "image/png" },
    ],
    apple: [{ url: "/walty-icon-1024.png", sizes: "1024x1024" }],
  },
  openGraph: {
    title: "Walty — PWHL Scores, Stats & Live Activities",
    description:
      "PWHL scores, stats, and Live Activities for iPhone, Widgets, Dynamic Island, and Apple Watch.",
    type: "website",
    siteName: "Walty",
    images: [
      {
        url: "/walty-icon-1024.png",
        width: 1024,
        height: 1024,
        alt: "Walty App Icon",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Walty — PWHL Scores & Stats for iOS",
    description:
      "Live Activities, Jailbreak alerts, Gold Plan odds, shot maps, and Spoiler-Free mode for the PWHL.",
    images: ["/walty-icon-1024.png"],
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

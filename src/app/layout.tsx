import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clavelo — Build fast. Test sooner. Scale on proof.",
  description:
    "Clavelo helps early-stage startups ship lean products and test them in market, so founders get real signals before they commit to a bigger build.",
  applicationName: "Clavelo",
  openGraph: {
    title: "Clavelo — Build fast. Test sooner. Scale on proof.",
    description:
      "Lean product builds for early-stage startups. Speed, clarity, and proof before you scale.",
    type: "website",
    siteName: "Clavelo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clavelo — Build fast. Test sooner. Scale on proof.",
    description:
      "Lean product builds for early-stage startups. Speed, clarity, and proof before you scale.",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}

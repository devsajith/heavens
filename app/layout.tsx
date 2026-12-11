import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { buildOpenGraph, SITE_URL } from "./lib/seo";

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

export const viewport: Viewport = {
  themeColor: "#16241c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Heavens Munnar Holiday Resort | Rooms, 4x4 Jeep Safari & Sightseeing",
    template: "%s | Heavens Munnar Holiday Resort",
  },
  description:
    "Experience serene nature stays at Heavens Munnar Holiday Resort, Valara, Adimali, Kerala. Comfortable room accommodations, 4x4 off-road jeep safaris, swimming pool, campfires, and curated sightseeing tours to Valara & Cheeyappara waterfalls.",
  keywords: [
    "Heavens Munnar",
    "Munnar Holiday Resort",
    "Heavens Valara Resort",
    "Resort in Valara Adimali",
    "Munnar room booking",
    "4x4 off-road jeep safari Munnar",
    "Valara waterfalls stay",
    "Cheeyappara waterfall resort",
    "Munnar sightseeing packages",
    "Budget luxury resort Munnar",
    "Idukki adventure resort",
    "Kerala hill station resort",
  ],
  authors: [{ name: "Heavens Munnar Holiday Resort", url: SITE_URL }],
  creator: "Heavens Munnar Holiday Resort",
  publisher: "Heavens Munnar Holiday Resort",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/logo.jpg", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: buildOpenGraph(
    "Heavens Munnar Holiday Resort | Rooms & 4x4 Jeep Safari",
    "Nature stays, 4x4 jeep safaris, pool & campfire near Valara & Cheeyappara waterfalls, Munnar."
  ),
  twitter: {
    card: "summary_large_image",
    title: "Heavens Munnar Holiday Resort | Rooms & 4x4 Safari",
    description:
      "Serene hill resort near Valara & Cheeyappara waterfalls, Munnar. Mountain view rooms, 4x4 off-road jeep safaris & campfire.",
    images: ["/og-image.jpg"],
    creator: "@heavensmunnar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

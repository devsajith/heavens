import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const viewport: Viewport = {
  themeColor: "#16241c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://heavensmunnar.com"),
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
  authors: [{ name: "Heavens Munnar Holiday Resort", url: "https://heavensmunnar.com" }],
  creator: "Heavens Munnar Holiday Resort",
  publisher: "Heavens Munnar Holiday Resort",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://heavensmunnar.com",
  },
  icons: {
    icon: [
      { url: "/logo.jpg", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://heavensmunnar.com",
    siteName: "Heavens Munnar Holiday Resort",
    title: "Heavens Munnar Holiday Resort | Rooms, 4x4 Jeep Safari & Sightseeing",
    description:
      "Stay comfortably in scenic Valara, Munnar. Book mountain-view rooms, 4x4 jeep safaris, and custom waterfall sightseeing packages with 24/7 guest support.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Heavens Munnar Holiday Resort - Rooms, 4x4 Jeep Safari & Sightseeing in Kerala",
        type: "image/jpeg",
      },
    ],
  },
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

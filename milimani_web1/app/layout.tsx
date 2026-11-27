import type { Metadata, Viewport } from "next";
import { Lexend, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#b91c1c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://milimaniacademy.sc.ke"),
  title: {
    default: "Schools in Kitengela | Milimani Kitengela Junior Academy | Best Private CBC School",
    template: "%s | Milimani Kitengela Junior Academy - Top School in Kitengela",
  },
  description:
    "Looking for the best schools in Kitengela? Milimani Kitengela Junior Academy is a premier private CBC school offering Reception (3 yrs+, no uniform), Kindergarten (PP1 & PP2), Primary (Grade 1-6), and Junior Secondary School (Grade 7-9 JSS). Modern STEM labs, computer coding hub, safe bus fleet across Kitengela, and national chess champions. Admissions in progress for 2026. Call 0112 792 933.",
  keywords: [
    "schools in kitengela",
    "best schools in kitengela",
    "top schools in kitengela",
    "private schools in kitengela",
    "list of schools in kitengela",
    "primary schools in kitengela",
    "junior secondary schools in kitengela",
    "CBC schools in kitengela",
    "best kindergarten in kitengela",
    "Milimani Kitengela Junior Academy",
    "Milimani Academy Kitengela",
    "Milimani School Kitengela",
    "Kitengela school transport bus",
    "affordable schools in kitengela",
    "Milimani Academy fees",
    "Milimani Academy admissions 2026",
    "schools near Namanga Road Kitengela",
    "National chess champions school Kenya",
    "Milimani Kitengela campus photos",
  ],
  authors: [{ name: "Milimani Kitengela Junior Academy", url: "https://milimaniacademy.sc.ke" }],
  creator: "Milimani Kitengela Junior Academy",
  publisher: "Milimani Kitengela Junior Academy",
  category: "Education",
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Schools in Kitengela | Milimani Kitengela Junior Academy | Best Private CBC School",
    description:
      "Looking for the best schools in Kitengela? Milimani Kitengela Junior Academy is a top-rated private CBC school offering Reception (3 yrs+), Primary, and Junior Secondary (JSS). Tour our modern new phase campus, STEM labs, and safe bus fleet.",
    url: "https://milimaniacademy.sc.ke/",
    siteName: "Milimani Kitengela Junior Academy",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: "/milimani-photos/campus-building-wide.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy New Phase Modern Tuition Complex and Campus Grounds in Kitengela",
      },
      {
        url: "/milimani-photos/campus-aerial-view.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Campus Aerial View and Modern Infrastructure",
      },
      {
        url: "/milimani-photos/main-gate.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Secure Main Gate Entrance in Kitengela",
      },
      {
        url: "/milimani-photos/jss-science-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Secondary School Modern STEM Science Laboratory",
      },
      {
        url: "/milimani-photos/digital-coding-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Digital Computer and Coding Laboratory",
      },
      {
        url: "/milimani-photos/kindergarten-playground.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Early Childhood Adventure Play Park",
      },
      {
        url: "/milimani-photos/transport-fleet-buses.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Safe School Bus Transport Fleet",
      },
      {
        url: "/milimani-photos/national-chess-champions.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Kenya National Chess Championship Trophy Winners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Schools in Kitengela | Milimani Kitengela Junior Academy",
    description:
      "Premier private CBC school in Kitengela, Kajiado County. Reception (3 yrs+), Primary, and Junior Secondary (JSS). Admission in Progress for 2026.",
    images: ["/milimani-photos/campus-building-wide.jpg"],
  },
  icons: {
    icon: [
      { url: "/assets/images/logo3.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  other: {
    "geo.region": "KE-28",
    "geo.placename": "Kitengela, Kajiado County, Kenya",
    "geo.position": "-1.4727;36.9583",
    "ICBM": "-1.4727, 36.9583",
    "format-detection": "telephone=yes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/logo3.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <JsonLd />
      </head>
      <body className="flex flex-col min-h-screen font-sans bg-brand-cream text-brand-charcoal antialiased">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

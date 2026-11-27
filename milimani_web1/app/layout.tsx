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
    default: "Milimani Kitengela Junior Academy | Best Private CBC School in Kitengela",
    template: "%s | Milimani Kitengela Junior Academy",
  },
  description:
    "Milimani Kitengela Junior Academy is a top-ranking private school in Kitengela, Kajiado County, Kenya offering holistic Competency-Based Curriculum (CBC) from Reception Class (3 yrs+), Kindergarten (PP1 & PP2), Primary (Grade 1-6), to Junior Secondary School (Grade 7-9 JSS). Modern new phase tuition blocks, science & computer labs, dedicated bus fleet, and championship chess club.",
  keywords: [
    "Milimani Kitengela Junior Academy",
    "Milimani Academy Kitengela",
    "Milimani Kitengela Junior Academy photos",
    "Milimani Kitengela Junior Academy campus",
    "Milimani Academy new phase building",
    "Best school in Kitengela",
    "Top private schools in Kitengela",
    "Best primary school in Kitengela",
    "Junior Secondary School JSS Kitengela",
    "Kindergarten in Kitengela",
    "Reception Class Kitengela 3 years",
    "CBC schools in Kajiado County",
    "Affordable private school Kitengela",
    "Kitengela school transport bus",
    "National chess champions school Kenya",
    "Kitengela academy campus photos",
    "Best junior academy Kenya",
    "Milimani Academy fees",
    "Milimani Academy admissions 2026",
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
    title: "Milimani Kitengela Junior Academy | Excellence in Education",
    description:
      "Premier private CBC school in Kitengela. Tour our new phase modern multi-storey tuition complex, early years reception (3 yrs+), primary, and Junior Secondary (JSS) with STEM laboratories and safe bus fleet.",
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
    title: "Milimani Kitengela Junior Academy | Best Private School in Kitengela",
    description:
      "Nurturing future leaders in Kitengela, Kajiado County. Quality CBC Kindergarten, Primary, and Junior Secondary School (JSS). Admission in Progress for 2026.",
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

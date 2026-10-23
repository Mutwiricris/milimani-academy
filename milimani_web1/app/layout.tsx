import type { Metadata } from "next";
import { Lexend, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://milimaniacademy.ac.ke"),
  title: "Milimani Kitengela Junior Academy | Excellence in Education",
  description:
    "Milimani Kitengela Junior Academy offers holistic, child-centred Kindergarten, Primary School (Grade 1-6), and Junior Secondary (Grade 7-9 JSS) education in Kitengela.",
  keywords: [
    "Milimani Academy",
    "Milimani Kitengela Junior Academy",
    "Kitengela Schools",
    "Kindergarten Kitengela",
    "JSS Kitengela",
    "Primary School Kitengela",
    "Reception Class Kitengela",
  ],
  authors: [{ name: "Milimani Kitengela Junior Academy" }],
  openGraph: {
    title: "Milimani Kitengela Junior Academy | Admission in Progress",
    description:
      "A gentle start to learning for children from 3 years. Quality CBC education, co-curricular activities, digital learning & affordable fees.",
    url: "https://milimaniacademy.ac.ke",
    siteName: "Milimani Kitengela Junior Academy",
    images: [
      {
        url: "/assets/images/logo3.png",
        width: 800,
        height: 600,
        alt: "Milimani Kitengela Junior Academy Logo",
      },
    ],
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${inter.variable}`}>
      <body className="flex flex-col min-h-screen font-sans bg-brand-cream text-brand-charcoal antialiased">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

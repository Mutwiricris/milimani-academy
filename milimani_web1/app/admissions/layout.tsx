import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admissions 2027 & Fees Guide | Milimani Kitengela Junior Academy",
  description:
    "Apply for 2027 admission at Milimani Kitengela Junior Academy: Reception (age 3+, no uniform), PP1–PP2, Primary (Grade 1–6) & JSS (Grade 7–9). Call 0112 792 933.",
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/admissions/",
  },
  openGraph: {
    title: "Admissions 2027 & Fees Guide | Milimani Kitengela Junior Academy",
    description:
      "2027 admissions open for Reception (3 yrs+), Kindergarten, Primary (Grade 1-6), and JSS (Grade 7-9) in Kitengela. Apply online today.",
    url: "https://milimaniacademy.sc.ke/admissions/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/main-gate.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy 2027 Admissions in Progress",
      },
    ],
  },
};

export default function AdmissionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admissions 2026 & Enrollment | Milimani Kitengela Junior Academy",
  description:
    "Enroll your child at Milimani Kitengela Junior Academy for the 2026 academic year. Accepting applications for Reception Class (ages 3+, no uniform required), Kindergarten PP1 & PP2, Primary School Grade 1-6, and Junior Secondary School JSS Grade 7-9. Affordable fees and safe bus transport in Kitengela.",
  keywords: [
    "Milimani Kitengela Junior Academy admissions",
    "School intake 2026 Kitengela",
    "Reception class admission Kitengela",
    "Kitengela school application form",
    "Junior secondary admission Kitengela",
    "Primary school enrollment Kitengela",
    "Affordable private school fees Kitengela",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/admissions/",
  },
  openGraph: {
    title: "Admissions 2026 | Milimani Kitengela Junior Academy",
    description:
      "Admission in Progress: Reception Class (3 yrs+), Kindergarten, Primary (Grade 1-6), and JSS (Grade 7-9). Apply online today.",
    url: "https://milimaniacademy.sc.ke/admissions/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/main-gate.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Admission in Progress 2026",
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

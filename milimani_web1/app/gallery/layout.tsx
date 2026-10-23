import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Milimani Photo Gallery | School Campus Photos in Kitengela",
  description:
    "Explore authentic high-definition photographs of Milimani Kitengela Junior Academy: modern multi-storey tuition blocks, kindergarten adventure play park, STEM science laboratory, school bus fleet, sports fields, and national chess champions.",
  keywords: [
    "Milimani Kitengela Junior Academy photos",
    "Milimani Academy campus pictures",
    "Kitengela school photos",
    "Best school playground in Kitengela",
    "JSS science lab photos Kitengela",
    "School bus transport Kitengela photos",
    "Kenya chess champions school photos",
    "CBC classroom images Kitengela",
  ],
  alternates: {
    canonical: "https://milimaniacademy.ac.ke/gallery",
  },
  openGraph: {
    title: "Milimani Kitengela Junior Academy Campus Photos & Grounds",
    description:
      "Tour our modern campus grounds, early childhood play parks, science labs, bus fleet, and athletic fields in Kitengela.",
    url: "https://milimaniacademy.ac.ke/gallery",
    type: "website",
    images: [
      {
        url: "/milimani-photos/campus-building-wide.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Modern Tuition Complex - Kitengela, Kenya",
      },
      {
        url: "/milimani-photos/kindergarten-playground.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Kindergarten Outdoor Play Park",
      },
      {
        url: "/milimani-photos/jss-science-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Junior Secondary STEM Chemistry & Biology Practical Lab",
      },
    ],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

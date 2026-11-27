import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Milimani Photo Gallery | School Campus Photos & New Phase in Kitengela",
  description:
    "Explore authentic high-definition photographs of Milimani Kitengela Junior Academy: new phase multi-storey tuition blocks, kindergarten adventure play park, STEM science laboratory, computer lab, safe school bus fleet, sports fields, and national chess champions in Kitengela, Kenya.",
  keywords: [
    "Milimani Kitengela Junior Academy photos",
    "Milimani Academy campus pictures",
    "Milimani Kitengela Junior Academy new phase",
    "Milimani Academy new building",
    "Kitengela school photos",
    "Best school playground in Kitengela",
    "JSS science lab photos Kitengela",
    "School bus transport Kitengela photos",
    "Kenya chess champions school photos",
    "CBC classroom images Kitengela",
    "Milimani Junior Secondary School photos",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/gallery/",
  },
  openGraph: {
    title: "Milimani Kitengela Junior Academy Campus Photos & New Phase Grounds",
    description:
      "Tour our newly expanded campus grounds, modern multi-storey tuition blocks, early childhood adventure play parks, STEM science labs, school bus fleet, and athletic fields in Kitengela.",
    url: "https://milimaniacademy.sc.ke/gallery/",
    type: "website",
    images: [
      {
        url: "https://milimaniacademy.sc.ke/milimani-photos/campus-building-wide.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy New Phase Modern Tuition Complex - Kitengela, Kenya",
      },
      {
        url: "https://milimaniacademy.sc.ke/milimani-photos/campus-aerial-view.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Campus Aerial View and Modern Classrooms",
      },
      {
        url: "https://milimaniacademy.sc.ke/milimani-photos/kindergarten-playground.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Kindergarten Outdoor Adventure Play Park",
      },
      {
        url: "https://milimaniacademy.sc.ke/milimani-photos/jss-science-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Junior Secondary STEM Chemistry & Biology Practical Science Lab",
      },
      {
        url: "https://milimaniacademy.sc.ke/milimani-photos/digital-coding-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Digital ICT & Scratch Coding Hub",
      },
      {
        url: "https://milimaniacademy.sc.ke/milimani-photos/transport-fleet-buses.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy School Bus Fleet in Kitengela",
      },
      {
        url: "https://milimaniacademy.sc.ke/milimani-photos/national-chess-champions.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy National Chess Championship Winners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Milimani Kitengela Junior Academy Photo Gallery | Kitengela, Kenya",
    description:
      "Tour authentic photographs of our modern campus, play parks, CBC classrooms, science labs, and bus fleet in Kitengela.",
    images: ["https://milimaniacademy.sc.ke/milimani-photos/campus-building-wide.jpg"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

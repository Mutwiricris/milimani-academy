import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Campus Location | Milimani Kitengela Junior Academy",
  description:
    "Contact Milimani Kitengela Junior Academy in Kitengela, Kajiado County, Kenya. Call 0112 792 933 or email milimanijuniorkitengela@gmail.com. Located next to Milimani area, Kitengela. Guided campus tours open Monday through Friday 8:00 AM - 4:00 PM.",
  keywords: [
    "Milimani Kitengela Junior Academy contact",
    "Milimani Academy phone number",
    "Where is Milimani Academy Kitengela located",
    "Schools near Milimani Kitengela",
    "Kitengela school campus directions",
    "Milimani Academy email",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/contact/",
  },
  openGraph: {
    title: "Contact Milimani Kitengela Junior Academy",
    description:
      "Get in touch or visit our campus located next to Milimani area, Kitengela. Open for school tours Monday to Friday.",
    url: "https://milimaniacademy.sc.ke/contact/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/main-gate.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Main Gate and Visitor Reception in Kitengela",
      },
    ],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

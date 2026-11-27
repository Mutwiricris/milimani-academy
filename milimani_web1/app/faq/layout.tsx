import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | Milimani Kitengela Junior Academy",
  description:
    "Find answers to common questions about Milimani Kitengela Junior Academy admissions, Reception Class for 3-year-olds (no uniform required), CBC curriculum, school bus transport routes, fees, and science labs.",
  keywords: [
    "Milimani Academy FAQ",
    "Kitengela school admission questions",
    "Reception class requirements Kitengela",
    "School transport fee Kitengela",
    "Kitengela CBC curriculum FAQ",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/faq/",
  },
  openGraph: {
    title: "Frequently Asked Questions | Milimani Kitengela Junior Academy",
    description:
      "All your questions answered regarding admissions, curriculum, transport, and facilities in Kitengela.",
    url: "https://milimaniacademy.sc.ke/faq/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/main-gate.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Information and Inquiries",
      },
    ],
  },
};

export default function FaqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What age levels are accepted at Milimani Kitengela Junior Academy?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We accept children starting from 3 years old in our Reception Program, Kindergarten (PP1 & PP2), Lower & Upper Primary (Grade 1 - 6), and Junior Secondary School (JSS Grade 7 - 9).",
        },
      },
      {
        "@type": "Question",
        name: "Is school uniform required for Reception Class learners?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No! As highlighted in our Reception Class Intake notice, no formal school uniform is required for 3-year-olds in reception. Comfortable play wear is permitted.",
        },
      },
      {
        "@type": "Question",
        name: "What curriculum does Milimani Academy follow?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We are 100% compliant with the Kenyan Competency-Based Curriculum (CBC), focusing on practical skills, digital literacy, critical thinking, values, and co-curricular talents.",
        },
      },
      {
        "@type": "Question",
        name: "Does the school provide transport services in Kitengela?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we operate a safe, reliable fleet of school buses and vans covering major residential estates across Kitengela and surrounding areas.",
        },
      },
      {
        "@type": "Question",
        name: "Where is Milimani Kitengela Junior Academy located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Milimani Kitengela Junior Academy is located next to Milimani area in Kitengela, Kajiado County, Kenya.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  );
}

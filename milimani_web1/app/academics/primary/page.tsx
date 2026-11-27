import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, CheckCircle2, Award, GraduationCap, Sparkles, Laptop, Calculator, Globe } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Primary School (Grade 1 - 6) | Best CBC Primary in Kitengela",
  description:
    "Top CBC Primary School in Kitengela offering lower and upper primary education (Grade 1 - 6). Continuous formative assessment, computer science lab, national chess club, and well-equipped school library.",
  keywords: [
    "Primary school in Kitengela",
    "Best CBC primary school Kitengela",
    "Grade 1 to 6 Kitengela",
    "Private primary school Kajiado",
    "Milimani Academy primary school",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/academics/primary/",
  },
  openGraph: {
    title: "Primary School (Grade 1 - 6) | Milimani Kitengela Junior Academy",
    description:
      "Comprehensive CBC primary learning empowering learners with critical thinking, literacy, science, digital skills, and moral character in Kitengela.",
    url: "https://milimaniacademy.sc.ke/academics/primary/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/primary-classroom-books.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy CBC Primary Classroom and Learning Desks",
      },
    ],
  },
};

export default function PrimaryPage() {
  const learningAreas = [
    {
      title: "Lower Primary (Grade 1 - 3)",
      desc: "Focusing on literacy, numeracy, Kiswahili, English, environmental activities, creative arts, and basic computer exposure. Continuous formative assessment ensures every learner masters core foundation concepts before moving to upper primary.",
      subjects: [
        "Literacy & English Activities",
        "Kiswahili Language & Insha",
        "Mathematical Activities",
        "Environmental & Hygiene Activities",
        "Psychomotor & Creative Arts",
        "Religious Education (CRE / IRE)",
      ],
      image: "/milimani-photos/primary-classroom-books.jpg",
      badgeColor: "bg-brand-red text-white",
    },
    {
      title: "Upper Primary (Grade 4 - 6)",
      desc: "Deepening subject specialization in Science & Technology, Agriculture, Social Studies, Home Science, Digital Literacy, and Creative Arts. Learners engage in practical projects, group presentations, and inter-class competitions.",
      subjects: [
        "Science & Technology Practical Projects",
        "Agriculture & Nutrition Practicals",
        "Social Studies & Citizenship",
        "Mathematics & Logic Reasoning",
        "English Composition & Comprehension",
        "Kiswahili Lugha na Insha",
        "Art, Craft & Music Education",
      ],
      image: "/milimani-photos/school-library.jpg",
      badgeColor: "bg-brand-blue text-white",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Primary Education (Grade 1 - 6)
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Primary School Curriculum
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Building strong foundational literacy, numeracy, scientific inquiry, and moral values under the CBC framework.
          </p>
        </div>
      </section>

      {/* Deep Learning Area Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {learningAreas.map((area, idx) => (
          <div
            key={area.title}
            className={`bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            <figure itemScope itemType="https://schema.org/ImageObject" className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md m-0">
              <meta itemProp="contentUrl" content={`https://milimaniacademy.sc.ke${area.image}`} />
              <meta itemProp="name" content={`Milimani Kitengela Junior Academy - ${area.title}`} />
              <Image
                src={area.image}
                alt={`Milimani Kitengela Junior Academy Primary - ${area.title} CBC Learning in Kitengela, Kenya`}
                title={`Milimani Kitengela Junior Academy Primary - ${area.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-black px-3.5 py-1 rounded-full shadow-md ${area.badgeColor}`}>
                  {area.title}
                </span>
              </div>
            </figure>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-brand-charcoal">
                {area.title}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {area.desc}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-black uppercase text-brand-red tracking-wider">
                  Core Subjects & Learning Areas:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {area.subjects.map((sub) => (
                    <div key={sub} className="flex items-center gap-2 text-xs font-bold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

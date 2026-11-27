import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, CheckCircle2, Laptop, FlaskConical, Award, Sparkles, BookOpen } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Junior Secondary School (JSS Grade 7 - 9) | Top STEM School Kitengela",
  description:
    "Leading Junior Secondary School (JSS Grade 7-9) in Kitengela, Kajiado County. Fully equipped STEM science laboratories, computer coding hub, pre-technical studies, continuous CBC SBA assessment, and career mentorship.",
  keywords: [
    "Junior Secondary School Kitengela",
    "JSS Grade 7 8 9 Kitengela",
    "Best JSS school in Kajiado County",
    "JSS science lab Kitengela",
    "Junior secondary admission Kitengela",
    "STEM junior academy Kenya",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/academics/junior-secondary/",
  },
  openGraph: {
    title: "Junior Secondary School (JSS) | Milimani Kitengela Junior Academy",
    description:
      "Advanced CBC STEM pathways in Physics, Chemistry, Biology, Mathematics, and Computer Science in Kitengela. Modern labs & experienced faculty.",
    url: "https://milimaniacademy.sc.ke/academics/junior-secondary/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/jss-science-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Modern JSS Science and Chemistry Laboratory",
      },
    ],
  },
};

export default function JuniorSecondaryPage() {
  const jssPillars = [
    {
      title: "STEM Science & Laboratory Practicals",
      category: "Physics, Chemistry & Biology",
      image: "/milimani-photos/jss-science-lab.jpg",
      description:
        "Our JSS learners execute hands-on experiments in dedicated, fully equipped science laboratories. They explore physics principles, chemical reactions, microscopic biology, and environmental science with safety guidance from specialized instructors.",
      features: [
        "Hands-on physics, chemistry & biology apparatus",
        "Microscopic specimen studies & digital sensors",
        "Practical CBC SBA (School Based Assessment) projects",
        "Safety gear & lab protocols",
      ],
      badgeColor: "bg-brand-blue text-white",
    },
    {
      title: "Pre-Technical & Agricultural Science",
      category: "Practical Life & Vocational Skills",
      image: "/milimani-photos/sports-field-wide.jpg",
      description:
        "Preparing learners with real-world technical and agricultural capabilities. Topics include technical drawing, basic woodworking logic, modern irrigation methods, crop management, home science, and nutrition.",
      features: [
        "Technical drawing & design mechanics",
        "Sustainable farming & drip irrigation practicals",
        "Home science & culinary nutrition skills",
        "Material science & simple tool operation",
      ],
      badgeColor: "bg-brand-green text-white",
    },
    {
      title: "Advanced ICT & Computer Science",
      category: "Programming & Digital Literacy",
      image: "/milimani-photos/digital-coding-lab.jpg",
      description:
        "JSS students transition from basic computer use to Scratch/Python coding logic, graphic design, spreadsheet analysis, digital presentation, and internet research ethics in our computer lab.",
      features: [
        "Coding logic & introductory programming",
        "Spreadsheets, word processing & slideshows",
        "Digital citizenship, online safety & research ethics",
        "Hardware identification & basic troubleshooting",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      title: "Languages, Humanities & Leadership",
      category: "Social Studies & Communication",
      image: "/milimani-photos/assembly-quadrangle.jpg",
      description:
        "Fostering articulate communication in English and Kiswahili alongside critical inquiry in History, Geography, Religious Education, and Civic Responsibility. Preparing learners for Senior High School pathways.",
      features: [
        "Advanced essay writing & literature analysis",
        "Kiswahili insha, fasihi & lugha mastery",
        "Social studies, civic duty & world history",
        "High school placement guidance & mentorship",
      ],
      badgeColor: "bg-purple-600 text-white",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-blue text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Grade 7 - Grade 9 Pathways
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Junior Secondary School (JSS)
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Empowering adolescent learners with STEM science skills, digital literacy, pre-technical competencies, and leadership.
          </p>
        </div>
      </section>

      {/* JSS Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {jssPillars.map((p, idx) => (
          <div
            key={p.title}
            className={`bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            <figure itemScope itemType="https://schema.org/ImageObject" className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md m-0">
              <meta itemProp="contentUrl" content={`https://milimaniacademy.sc.ke${p.image}`} />
              <meta itemProp="name" content={`Milimani Kitengela Junior Secondary School - ${p.title}`} />
              <Image
                src={p.image}
                alt={`Milimani Kitengela Junior Academy Junior Secondary School (JSS) - ${p.title} in Kitengela, Kenya`}
                title={`Milimani Kitengela Junior Academy JSS - ${p.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-black px-3.5 py-1 rounded-full shadow-md ${p.badgeColor}`}>
                  {p.category}
                </span>
              </div>
            </figure>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-brand-charcoal">
                {p.title}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {p.description}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-black uppercase text-brand-blue tracking-wider">
                  Pathway Highlights:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs font-bold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                      <span>{f}</span>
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

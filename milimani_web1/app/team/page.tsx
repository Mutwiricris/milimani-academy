import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, GraduationCap, Award, CheckCircle2, Sparkles } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Our Teaching Staff & Leadership | Qualified TSC Educators Kitengela",
  description:
    "Meet the qualified, passionate, and TSC-certified teachers shaping future leaders at Milimani Kitengela Junior Academy: Senior leadership, Early Years specialists, Primary subject instructors, and JSS STEM faculty.",
  keywords: [
    "Teachers at Milimani Academy",
    "TSC certified teachers Kitengela",
    "Best primary school teachers Kitengela",
    "JSS science faculty Kajiado",
    "Early childhood teachers Kitengela",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/team/",
  },
  openGraph: {
    title: "Teaching Staff & School Leadership | Milimani Kitengela Junior Academy",
    description:
      "Meet our qualified TSC educators and administrators in Kitengela, Kajiado County.",
    url: "https://milimaniacademy.sc.ke/team/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/admin-wing.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Administration and Faculty Wing",
      },
    ],
  },
};

export default function TeamPage() {
  const staffCategories = [
    {
      title: "School Leadership & Management",
      desc: "Experienced educational administrators guiding academic strategy, CBC compliance, staff mentoring, and school growth.",
      count: "Senior Administrative Team",
      image: "/milimani-photos/admin-wing.jpg",
    },
    {
      title: "Early Years & Kindergarten Specialists",
      desc: "Nurturing early childhood educators trained in play-based learning, phonics, motor skills, and gentle reception class care.",
      count: "10+ Early Childhood Educators",
      image: "/milimani-photos/kindergarten-classroom-tables.jpg",
    },
    {
      title: "Primary School Subject Teachers",
      desc: "TSC-certified primary teachers specializing in Mathematics, English, Kiswahili, Science & Technology, Agriculture, and Social Studies.",
      count: "15+ Primary Subject Teachers",
      image: "/milimani-photos/primary-classroom-books.jpg",
    },
    {
      title: "Junior Secondary (JSS) STEM Faculty",
      desc: "Specialized instructors in Physics, Chemistry, Biology, Mathematics, Computer Science, and Pre-Technical Studies.",
      count: "8+ JSS Faculty Members",
      image: "/milimani-photos/jss-science-lab.jpg",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Our Dedicated Educators
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Teaching Staff & Leadership
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Meet the qualified, passionate, and TSC-certified teachers shaping future leaders at Milimani Kitengela.
          </p>
        </div>
      </section>

      {/* Staff Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {staffCategories.map((cat) => (
            <div
              key={cat.title}
              className="bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all overflow-hidden flex flex-col group"
            >
              <div className="relative h-56 sm:h-64 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={`Milimani Kitengela Junior Academy Qualified Faculty & Staff - ${cat.title} in Kitengela`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-3 py-1 rounded-full shadow-md">
                    {cat.count}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black text-brand-charcoal mb-2">{cat.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{cat.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

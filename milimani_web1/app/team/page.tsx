import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, GraduationCap, Award, CheckCircle2, Sparkles } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Our Teaching Staff & Leadership | Milimani Kitengela Junior Academy",
  description:
    "Meet our qualified TSC educators, school leadership team, early childhood specialists, and subject instructors at Milimani Kitengela Junior Academy.",
};

export default function TeamPage() {
  const staffCategories = [
    {
      title: "School Leadership & Management",
      desc: "Experienced educational administrators guiding academic strategy, CBC compliance, staff mentoring, and school growth.",
      count: "Senior Administrative Team",
    },
    {
      title: "Early Years & Kindergarten Specialists",
      desc: "Nurturing early childhood educators trained in play-based learning, phonics, motor skills, and gentle reception class care.",
      count: "10+ Early Childhood Educators",
    },
    {
      title: "Primary School Subject Teachers",
      desc: "TSC-certified primary teachers specializing in Mathematics, English, Kiswahili, Science & Technology, Agriculture, and Social Studies.",
      count: "15+ Primary Subject Teachers",
    },
    {
      title: "Junior Secondary (JSS) STEM Faculty",
      desc: "Specialized instructors in Physics, Chemistry, Biology, Mathematics, Computer Science, and Pre-Technical Studies.",
      count: "8+ JSS Faculty Members",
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
              className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="bg-brand-red/10 text-brand-red text-xs font-black uppercase px-3 py-1 rounded-full">
                  {cat.count}
                </span>
                <Users className="w-6 h-6 text-brand-red" />
              </div>
              <h3 className="text-2xl font-black text-brand-charcoal">{cat.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">{cat.desc}</p>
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

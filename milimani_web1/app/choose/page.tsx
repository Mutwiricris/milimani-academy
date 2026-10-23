import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Trophy, Users, Laptop, HeartHandshake, Bus, Sparkles, ArrowRight } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Why Choose Milimani | Key School Advantages & Excellence",
  description:
    "Discover the top reasons parents choose Milimani Kitengela Junior Academy: 100% CBC compliance, affordable fees, top chess achievements, and safe transport.",
};

export default function ChoosePage() {
  const advantages = [
    {
      title: "1. 100% CBC Curriculum Compliance",
      desc: "Fully aligned with KICD standards across Kindergarten, Primary (Grade 1-6), and Junior Secondary (Grade 7-9 JSS) with continuous School Based Assessments.",
      icon: CheckCircle2,
    },
    {
      title: "2. Affordable & Transparent Fee Structure",
      desc: "Providing high-quality private education with competitive fee structures, flexible payment options, and no hidden costs.",
      icon: Trophy,
    },
    {
      title: "3. Reception Class Uniform Exemption",
      desc: "A gentle start for 3-year-olds where no formal uniform is required, creating a comfortable, stress-free transition from home.",
      icon: HeartHandshake,
    },
    {
      title: "4. State-of-the-Art Science & ICT Labs",
      desc: "Dedicated computer workstations and Junior Secondary science laboratories equipped with physics, chemistry, and biology apparatus.",
      icon: Laptop,
    },
    {
      title: "5. National Chess & Co-Curricular Trophies",
      desc: "Top achievements in national school chess leagues (including Alliance High School meets), football, swimming, scouting, and performing arts.",
      icon: Trophy,
    },
    {
      title: "6. Safe & Comprehensive Transport Network",
      desc: "Modern bus fleet with speed governors, seatbelts, experienced drivers, and attendants covering Kitengela and surrounding residential routes.",
      icon: Bus,
    },
    {
      title: "7. Pastoral Guidance & Mental Wellbeing",
      desc: "Professional counseling services, zero-tolerance anti-bullying policy, and character education grounding learners in moral integrity.",
      icon: ShieldCheck,
    },
    {
      title: "8. TSC-Certified & Dedicated Educators",
      desc: "Passionate teachers committed to child-centred instruction, individualized student attention, and continuous professional development.",
      icon: Users,
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-yellow text-brand-charcoal py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-red text-white text-xs font-black uppercase px-4 py-1.5 rounded-full">
            The Milimani Difference
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Why Choose Milimani Academy?
          </h1>
          <p className="text-gray-800 text-base sm:text-lg max-w-2xl mx-auto font-bold">
            Discover why hundreds of parents in Kitengela trust us with their children's education and character development.
          </p>
        </div>
      </section>

      {/* 8 Advantages Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {advantages.map((adv) => {
            const Icon = adv.icon;
            return (
              <div
                key={adv.title}
                className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-brand-charcoal">{adv.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">{adv.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

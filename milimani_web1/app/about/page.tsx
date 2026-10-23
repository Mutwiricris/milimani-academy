import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Award, ShieldCheck, Heart, Users, CheckCircle2, Target, Eye } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "About Our Academy | Milimani Kitengela Junior Academy",
  description:
    "Learn about Milimani Kitengela Junior Academy, our educational philosophy, mission, vision, values, and community impact in Kitengela.",
};

export default function AboutPage() {
  const values = [
    { title: "Academic Excellence", desc: "Setting high standards through rigorous CBC instruction, continuous assessment, and individual learner support." },
    { title: "Moral Integrity & Discipline", desc: "Instilling honesty, respect, spiritual grounding, and ethical responsibility in everyday school life." },
    { title: "Holistic Talent Nurturing", desc: "Equally prioritizing sports, chess, music, drama, scouting, and digital literacy alongside academics." },
    { title: "Inclusive & Safe Community", desc: "Fostering a welcoming environment where every child feels valued, safe, and encouraged." },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Discover Milimani
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            About Our Academy
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Providing qualitative, child-centred, and value-driven education in Kitengela, Kajiado County.
          </p>
        </div>
      </section>

      {/* History & Mission Overview Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-gray-100 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="bg-brand-red/10 text-brand-red text-xs font-black uppercase px-4 py-1 rounded-full border border-brand-red/20">
              Our Story & Heritage
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-charcoal">
              Empowering Future Leaders Since Foundation
            </h2>
            <p className="text-gray-700 text-base leading-relaxed font-medium">
              Milimani Kitengela Junior Academy was established to address the growing need for high-quality, holistic, and affordable private CBC education in Kitengela.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              From our humble beginnings with early childhood classes, we have expanded into a comprehensive institution spanning Reception Class, Kindergarten, Primary School (Grade 1–6), and Junior Secondary School (JSS Grade 7–9).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-brand-cream p-5 rounded-2xl border border-gray-200">
                <div className="flex items-center gap-2 text-brand-red font-black text-sm uppercase mb-1">
                  <Target className="w-5 h-5" />
                  <span>Our Mission</span>
                </div>
                <p className="text-xs text-gray-700 font-medium leading-relaxed">
                  To provide a child-centred learning environment that fosters academic excellence, moral discipline, creative innovation, and physical fitness.
                </p>
              </div>

              <div className="bg-brand-cream p-5 rounded-2xl border border-gray-200">
                <div className="flex items-center gap-2 text-brand-blue font-black text-sm uppercase mb-1">
                  <Eye className="w-5 h-5" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs text-gray-700 font-medium leading-relaxed">
                  To be the premier junior academy in Kajiado County recognized for nurturing holistic, patriotic, and globally competitive young leaders.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-80 sm:h-96 rounded-3xl overflow-hidden border-4 border-white shadow-poster">
            <Image src="/assets/images/discover/about/campus.jpg" alt="Milimani Academy Campus" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1 rounded-full">
            Our Guiding Pillars
          </span>
          <h2 className="text-3xl font-black text-brand-charcoal">
            Core Values That Define Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div key={v.title} className="bg-white p-6 rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all space-y-2">
              <div className="w-8 h-8 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center font-black text-xs">
                ★
              </div>
              <h3 className="text-base font-extrabold text-brand-charcoal">{v.title}</h3>
              <p className="text-xs text-gray-600 font-medium leading-relaxed">{v.desc}</p>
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

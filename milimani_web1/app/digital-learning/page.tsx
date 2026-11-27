import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Laptop, Code, ShieldCheck, CheckCircle2, Sparkles, Globe, Cpu } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Digital Learning & Computer Hub | Coding & ICT Lab in Kitengela",
  description:
    "Equipping students for the future: modern computer lab, Scratch coding, robotics, digital literacy curriculum, and safe high-speed internet at Milimani Kitengela Junior Academy.",
  keywords: [
    "Digital learning in Kitengela",
    "School computer lab Kitengela",
    "Scratch coding for kids Kenya",
    "ICT education primary school Kitengela",
    "Digital literacy CBC Kenya",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/digital-learning/",
  },
  openGraph: {
    title: "Digital Learning & Computer Hub | Milimani Kitengela Junior Academy",
    description:
      "Modern ICT lab, Scratch coding, and 21st-century digital literacy skills in Kitengela.",
    url: "https://milimaniacademy.sc.ke/digital-learning/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/digital-coding-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Digital ICT and Computer Coding Hub",
      },
    ],
  },
};

export default function DigitalLearningPage() {
  const digitalFeatures = [
    {
      title: "Workstation ICT Laboratory",
      desc: "Equipped with modern desktop computers, high-speed fiber connectivity, and dedicated workstations for every pupil during scheduled ICT lessons.",
      image: "/milimani-photos/digital-coding-lab.jpg",
      items: ["Individual desktop stations per pupil", "High-speed fiber internet connection", "Child-safe content filters & firewall protection"],
    },
    {
      title: "Coding & Algorithmic Thinking",
      desc: "Introducing block-based programming (Scratch) and problem-solving logic to enable students to build their own interactive games, animations, and stories.",
      image: "/milimani-photos/kindergarten-multimedia-room.jpg",
      items: ["Scratch block coding & logic design", "Interactive animation & game development", "Introduction to HTML/Python for JSS"],
    },
    {
      title: "Digital Research & E-Learning",
      desc: "Integrating digital educational content across Science, Social Studies, and Mathematics to enhance visual learning and independent research.",
      image: "/milimani-photos/school-library.jpg",
      items: ["Interactive CBC educational video modules", "Digital encyclopedias & e-textbooks", "Safe web research skills"],
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-950 text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Future-Ready Education
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Digital Learning & Computer Hub
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Equipping learners with digital literacy, computer science logic, typing proficiency, and cyber safety from early primary.
          </p>
        </div>
      </section>

      {/* Digital Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {digitalFeatures.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-gray-100">
                  <Image
                    src={f.image}
                    alt={`Milimani Kitengela Junior Academy Digital Tech Hub - ${f.title} in Kitengela`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-extrabold text-brand-charcoal">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">{f.desc}</p>
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                {f.items.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-bold text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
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

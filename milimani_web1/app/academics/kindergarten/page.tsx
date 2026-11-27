import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Heart,
  CheckCircle2,
  Smile,
  BookOpen,
  Clock,
  ShieldCheck,
  Phone,
  ArrowRight,
} from "lucide-react";
import { ReceptionIntakeCard } from "@/components/ui/ReceptionIntakeCard";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Kindergarten & Reception Class Intake | Best Early Childhood Education Kitengela",
  description:
    "Top-rated Kindergarten & Reception Class program in Kitengela for children from 3 years old. Play-based CBC early learning, motor skills development, dedicated play park, and no school uniform required for 3-year-olds.",
  keywords: [
    "Kindergarten in Kitengela",
    "Best nursery school Kitengela",
    "Reception Class Kitengela 3 years",
    "Early childhood development Kitengela",
    "PP1 PP2 admission Kitengela",
    "Play-based learning school Kitengela",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/academics/kindergarten/",
  },
  openGraph: {
    title: "Kindergarten & Reception Class | Milimani Kitengela Junior Academy",
    description:
      "A gentle start to learning for children from 3 years old in Kitengela. Safe play park, dedicated early childhood educators, and affordable fees.",
    url: "https://milimaniacademy.sc.ke/academics/kindergarten/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/kindergarten-playground.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Kindergarten Outdoor Play Park",
      },
    ],
  },
};

export default function KindergartenPage() {
  const earlyPillars = [
    {
      title: "Language Activities & Early Phonics",
      desc: "Developing vocabulary, listening comprehension, letter recognition, and speech articulation through storytelling, songs, and interactive flashcards.",
      image: "/milimani-photos/kindergarten-classroom-boards.jpg",
      items: ["Phonics letter sounds & recognition", "Vocabulary building through picture stories", "Listening comprehension & rhyme recitations"],
    },
    {
      title: "Mathematical & Logical Reasoning",
      desc: "Building number sense, counting skills, shape recognition, patterns, and basic sorting exercises using hands-on counting blocks and tactile learning kits.",
      image: "/milimani-photos/kindergarten-classroom-tables.jpg",
      items: ["Number recognition 1 - 50", "Basic shapes, colors & pattern sorting", "Simple measurement & spatial awareness"],
    },
    {
      title: "Psychomotor & Outdoor Creative Arts",
      desc: "Fine and gross motor skills development through play dough modeling, coloring, outdoor games, climbing structures, and physical coordination drills.",
      image: "/milimani-photos/kindergarten-playground.jpg",
      items: ["Fine motor skills (Pencil grip, cutting & coloring)", "Gross motor skills (Climbing, balancing, sprinting)", "Creative drawing, finger painting & craft modeling"],
    },
    {
      title: "Environmental & Social Values",
      desc: "Learning personal hygiene, etiquette, sharing, environmental care, and spiritual values in a warm, friendly classroom environment.",
      image: "/milimani-photos/kindergarten-multimedia-room.jpg",
      items: ["Personal hygiene & handwashing routines", "Social manners, empathy & turn-taking", "Religious values & appreciation of nature"],
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-green text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Early Years CBC Education
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Kindergarten & Reception Class
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            A gentle, play-based, and nurturing start to learning for young children from 3 years old.
          </p>
        </div>
      </section>

      {/* Reception Intake Poster Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ReceptionIntakeCard />
      </section>

      {/* Curriculum Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="bg-brand-green/10 text-brand-green text-xs font-black uppercase px-4 py-1 rounded-full border border-brand-green/30">
            Early Learning Framework
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-charcoal">
            Nurturing Foundational Capabilities
          </h2>
          <p className="text-gray-600 text-sm font-medium">
            Our Early Years CBC curriculum is designed around play, exploration, and child-centered discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {earlyPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all p-6 sm:p-8 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <figure itemScope itemType="https://schema.org/ImageObject" className="relative h-48 w-full rounded-2xl overflow-hidden border border-gray-100 m-0">
                  <meta itemProp="contentUrl" content={`https://milimaniacademy.sc.ke${pillar.image}`} />
                  <meta itemProp="name" content={`Milimani Kitengela Junior Academy - ${pillar.title}`} />
                  <Image
                    src={pillar.image}
                    alt={`Milimani Kitengela Junior Academy Kindergarten - ${pillar.title} in Kitengela, Kenya`}
                    title={`Milimani Kitengela Junior Academy Kindergarten - ${pillar.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </figure>

                <h3 className="text-xl font-extrabold text-brand-charcoal">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-1.5">
                {pillar.items.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-bold text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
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

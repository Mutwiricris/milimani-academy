import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Trophy,
  Award,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Flame,
  Heart,
  ArrowRight,
} from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Sports & National Chess Championships | Milimani Kitengela Junior Academy",
  description:
    "Milimani Kitengela Junior Academy sports excellence: National Chess Champions, full-size football pitch, athletics track, swimming, and martial arts in Kitengela.",
  keywords: [
    "School sports in Kitengela",
    "National chess championships school Kenya",
    "Alliance High School chess tournament",
    "Kitengela school football pitch",
    "School athletics Kitengela",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/sports/",
  },
  openGraph: {
    title: "Sports Spectacular & National Chess | Milimani Kitengela Junior Academy",
    description:
      "Trophy-winning national chess champions and vibrant outdoor athletic programs in Kitengela.",
    url: "https://milimaniacademy.sc.ke/sports/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/national-chess-champions.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy National Chess Champions with Trophies",
      },
    ],
  },
};

export default function SportsPage() {
  const sportsList = [
    {
      id: "chess",
      title: "National Chess Championships",
      category: "Strategic Mind Sports",
      image: "/milimani-photos/national-chess-champions.jpg",
      description:
        "Milimani Kitengela Junior Academy is a powerhouse in school chess tournaments across Kenya. Guided by expert instructors, our learners compete at county and national levels—including the prestigous championships hosted at Alliance High School—building mental endurance, strategic foresight, and academic discipline.",
      benefits: [
        "Develops spatial reasoning, math skills & logical analysis",
        "Participation in Kajiado County & National School Chess Leagues",
        "Trophy awards, medals & national player rating points",
        "Weekly coaching sessions for beginner, intermediate & advanced levels",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      id: "football",
      title: "Football & Inter-House League",
      category: "Teamwork & Athletic Agility",
      image: "/milimani-photos/sports-field-wide.jpg",
      description:
        "Our football program combines physical agility drills, ball control mastery, tactical positioning, and sportsmanship. Pupils participate in weekly inter-house league matches and friendly fixtures against guest primary schools in Kitengela.",
      benefits: [
        "Cardiovascular fitness, stamina & speed conditioning",
        "Team coordination, communication & leadership skills",
        "Annual Inter-House Sports Gala championships",
        "Coaching by qualified physical education instructors",
      ],
      badgeColor: "bg-brand-green text-white",
    },
    {
      id: "swimming",
      title: "Swimming & Aquatic Safety",
      category: "Full-Body Endurance & Water Safety",
      image: "/assets/images/school-life/sports/swimming.jpg",
      description:
        "Swimming is both a vital life skill and an excellent low-impact exercise. Our school pool is temperature-filtered and monitored by certified lifeguards. Learners progress from basic water confidence and floating techniques to advanced freestyle, breaststroke, backstroke, and butterfly swimming styles.",
      benefits: [
        "Complete water confidence & life-saving techniques",
        "Improved lung capacity, flexibility & muscle strength",
        "Structured swimming galas and time trials",
        "Certified lifeguards on duty during every session",
      ],
      badgeColor: "bg-brand-blue text-white",
    },
    {
      id: "athletics",
      title: "Track & Field Athletics",
      category: "Speed, Endurance & Field Events",
      image: "/milimani-photos/sports-field-campus.jpg",
      description:
        "Fostering athletic speed and field event mastery. Students train in 100m sprints, 200m, 400m, 800m relay races, long jump, high jump, shot put, and javelin events in preparation for annual inter-school athletics meets.",
      benefits: [
        "Explosive sprint technique & endurance running",
        "Field event mechanics (Long jump, High jump, Shot put)",
        "Selection for sub-county & regional athletics competitions",
        "Promotes perseverance, goal setting & healthy lifestyle",
      ],
      badgeColor: "bg-brand-yellow text-brand-charcoal",
    },
    {
      id: "martial-arts",
      title: "Martial Arts & Taekwondo",
      category: "Self-Defense & Personal Discipline",
      image: "/assets/images/resource/3.png",
      description:
        "Teaching self-defense techniques, posture, balance, and mental discipline through structured Taekwondo belt progression. Instructors emphasize respect, self-control, and non-violent conflict resolution.",
      benefits: [
        "Personal discipline, focus & emotional regulation",
        "Self-defense martial art techniques & belt grading",
        "Flexibility, core strength & body coordination",
        "Annual martial arts demonstrations & grading exams",
      ],
      badgeColor: "bg-purple-600 text-white",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Physical Excellence & Sportsmanship
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Sports & Athletics
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Developing athletic talent, team spirit, physical endurance, and national championship achievements at Milimani.
          </p>
        </div>
      </section>

      {/* Intro Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-gray-100 shadow-card space-y-4 text-center max-w-4xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red mx-auto">
            <Trophy className="w-6 h-6 text-brand-red" />
          </div>
          <h2 className="text-3xl font-black text-brand-charcoal">
            Building Healthy Minds in Active Bodies
          </h2>
          <p className="text-gray-600 text-base leading-relaxed font-medium">
            Sports and physical education at Milimani Academy are designed to teach learners resilience, fair play, physical fitness, and leadership skills. Whether competing in national chess leagues or sprinting on the athletics track, our students embody our school motto: <strong>Endeavour to Excel</strong>.
          </p>
        </div>
      </section>

      {/* In-Depth Sports Disciplines Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {sportsList.map((sport, idx) => (
          <div
            key={sport.id}
            id={sport.id}
            className={`bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md group">
              <Image
                src={sport.image}
                alt={`Milimani Kitengela Junior Academy Athletics & Sports - ${sport.title} in Kitengela`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-black px-3.5 py-1 rounded-full shadow-md ${sport.badgeColor}`}>
                  {sport.category}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black text-brand-charcoal">
                {sport.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {sport.description}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-black uppercase text-brand-red tracking-wider">
                  Health & Athletic Benefits:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {sport.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-2 text-xs font-bold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Poster Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

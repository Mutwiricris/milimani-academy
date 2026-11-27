import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Smile,
  Users,
  Trophy,
  Sparkles,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  Award,
  ArrowRight,
} from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Life at Milimani | Student Culture, Leadership & Daily Routine",
  description:
    "Experience student life at Milimani Kitengela Junior Academy: daily school timetables, student leadership council, cultural festivals, community service, and peer mentorship in Kitengela.",
  keywords: [
    "Student life in Kitengela schools",
    "School daily routine Kitengela",
    "Student leadership council Kitengela",
    "Cultural events schools Kenya",
    "Life at Milimani Junior Academy",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/life-at-milimani/",
  },
  openGraph: {
    title: "Life at Milimani | Student Experience & Community Culture",
    description:
      "Where academic rigor meets friendship, leadership, cultural celebration, and character development in Kitengela.",
    url: "https://milimaniacademy.sc.ke/life-at-milimani/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/campus-aerial-view.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Student Community and Campus Courtyard",
      },
    ],
  },
};

export default function LifeAtMilimaniPage() {
  const dailySchedule = [
    { time: "7:30 AM - 8:00 AM", event: "Arrival, Morning Assembly & Devotional Reflection" },
    { time: "8:00 AM - 10:40 AM", event: "Core Academic CBC Classes (Literacy, Numeracy, STEM)" },
    { time: "10:40 AM - 11:10 AM", event: "Mid-Morning Break & Nutritious Hot Snack" },
    { time: "11:10 AM - 1:10 PM", event: "Practical Science, Computer ICT Hub & Language Sessions" },
    { time: "1:10 PM - 2:00 PM", event: "Balanced Lunch & Supervised Outdoor Play" },
    { time: "2:00 PM - 3:30 PM", event: "Creative Arts, Project Work & Assessment Reviews" },
    { time: "3:30 PM - 4:40 PM", event: "Co-Curricular Clubs, Sports Training & Departure" },
  ];

  const lifePillars = [
    {
      title: "Vibrant Student Community & Peer Mentorship",
      category: "School Culture & Social Growth",
      image: "/milimani-photos/campus-aerial-view.jpg",
      description:
        "Student life at Milimani is filled with energy, friendship, and mutual respect. We cultivate a warm, family-like environment where pupils learn to collaborate, resolve conflicts amicably, and support one another. Older pupils serve as 'Big Brothers and Sisters' to guide younger learners during breaks and school events.",
      features: [
        "Peer mentorship & buddy system pairing senior & junior learners",
        "Inclusive classroom environment celebrating diverse talents",
        "Inter-house friendly spirit (Red, Blue, Green & Yellow Houses)",
        "Student of the Week & Star Learner recognition awards",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      title: "Student Leadership & Prefects Council",
      category: "Civic Duty & Responsibility",
      image: "/milimani-photos/assembly-quadrangle.jpg",
      description:
        "Developing tomorrow's leaders today. Our democratic student council allows learners to run for leadership positions such as Head Prefect, Academic Captain, Sports Captain, Environmental Officer, and Sanitation Captain. Prefects are trained in communication, organization, and peer conflict resolution.",
      features: [
        "Democratic election of Head Boy, Head Girl & House Captains",
        "Weekly leadership council meetings with school administration",
        "Training workshops on public speaking, ethics & responsibility",
        "Active student voice in planning school events & sports galas",
      ],
      badgeColor: "bg-brand-blue text-white",
    },
    {
      title: "Cultural Celebrations & Creative Arts Days",
      category: "Heritage & Expressive Arts",
      image: "/milimani-photos/kindergarten-classroom-boards.jpg",
      description:
        "We celebrate Kenya's rich cultural diversity and international heritage. Annual events such as Cultural Day, Talent Shows, Music Festivals, and Drama Nights showcase traditional dances, songs, costumes, drama plays, and culinary dishes prepared by our school community.",
      features: [
        "Annual Cultural Heritage Day & Traditional Costume Parades",
        "Milimani Music & Drama Talent Showcase",
        "Art & Crafts Exhibition highlighting student CBC artwork",
        "National holiday celebrations & patriotic historical pageants",
      ],
      badgeColor: "bg-brand-green text-white",
    },
    {
      title: "Community Outreach & Social Responsibility",
      category: "Service Learning & Empathy",
      image: "/milimani-photos/main-gate.jpg",
      description:
        "Learning empathy through action. Our students regularly participate in community service projects, including visiting local children's homes, tree planting in Kitengela, environmental cleanup drives, and food donation campaigns during holidays.",
      features: [
        "Annual visits & donations to local children's homes",
        "Community tree planting & environmental cleanup in Kitengela",
        "Charity fundraising drives organized by student council",
        "Teaching empathy, gratitude & social responsibility",
      ],
      badgeColor: "bg-brand-yellow text-brand-charcoal",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Page Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            The Milimani Experience
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Life at Milimani Academy
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Where learning goes hand-in-hand with friendship, leadership, cultural celebration, and character development.
          </p>
        </div>
      </section>

      {/* Intro Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-gray-100 shadow-card space-y-4 text-center max-w-4xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-brand-yellow/30 flex items-center justify-center text-brand-charcoal mx-auto">
            <Sparkles className="w-6 h-6 text-brand-red" />
          </div>
          <h2 className="text-3xl font-black text-brand-charcoal">
            A Rich, Fulfilling School Experience
          </h2>
          <p className="text-gray-600 text-base leading-relaxed font-medium">
            At Milimani Kitengela Junior Academy, every school day is structured to balance focused academic learning with joyful social interaction, physical exercise, creative arts, and leadership responsibility.
          </p>
        </div>
      </section>

      {/* Daily Routine / Timetable Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-brand-charcoal to-slate-900 text-white rounded-3xl p-8 sm:p-12 border-4 border-brand-red/30 shadow-poster space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1 rounded-full">
              <Clock className="w-4 h-4 text-brand-red" />
              <span>Daily Routine</span>
            </div>
            <h2 className="text-3xl font-black text-white uppercase">
              A Typical Day at Milimani Academy
            </h2>
            <p className="text-gray-300 text-sm font-medium">
              Structured to optimize learning focus, physical rest, nutritious meals, and co-curricular play.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailySchedule.map((item, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 flex items-start gap-3 text-xs font-bold text-white"
              >
                <div className="w-7 h-7 rounded-full bg-brand-red text-white flex items-center justify-center font-black shrink-0 text-xs">
                  {i + 1}
                </div>
                <div>
                  <span className="text-brand-yellow block text-xs">{item.time}</span>
                  <span className="text-gray-100 font-medium text-xs sm:text-sm">{item.event}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-Depth Life Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {lifePillars.map((pillar, idx) => (
          <div
            key={pillar.title}
            className={`bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md group">
              <Image
                src={pillar.image}
                alt={`Milimani Kitengela Junior Academy Student Life - ${pillar.title} in Kitengela`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-black px-3.5 py-1 rounded-full shadow-md ${pillar.badgeColor}`}>
                  {pillar.category}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black text-brand-charcoal">
                {pillar.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {pillar.description}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-black uppercase text-brand-red tracking-wider">
                  Program Highlights & Activities:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pillar.features.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-xs font-bold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{f}</span>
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

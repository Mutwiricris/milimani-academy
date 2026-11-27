import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HeartHandshake,
  Smile,
  ShieldCheck,
  Heart,
  Users,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Phone,
} from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Mental Wellbeing, Counseling & Pastoral Care | Milimani Kitengela Junior Academy",
  description:
    "Student mental health, professional guidance & counseling, character education, and strict zero-tolerance anti-bullying policy at Milimani Kitengela Junior Academy.",
  keywords: [
    "Child mental health schools Kenya",
    "Guidance and counseling schools Kitengela",
    "Anti-bullying school Kenya",
    "Pastoral care junior academy Kitengela",
    "Safe schools in Kitengela",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/mental-wellbeing/",
  },
  openGraph: {
    title: "Mental Wellbeing & Pastoral Care | Milimani Kitengela Junior Academy",
    description:
      "A nurturing safe haven where every child feels emotionally secure, valued, and morally grounded in Kitengela.",
    url: "https://milimaniacademy.sc.ke/mental-wellbeing/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/bully-free-zone.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Official Bully Free Safe Haven Zone",
      },
    ],
  },
};

export default function MentalWellbeingPage() {
  const wellbeingPillars = [
    {
      title: "Professional Guidance & Counseling Services",
      category: "Emotional Support & Mentorship",
      image: "/milimani-photos/admin-wing.jpg",
      description:
        "Navigating childhood and adolescence requires gentle, expert support. Milimani Academy employs dedicated, trained guidance counselors who offer confidential one-on-one sessions, small group workshops, and peer conflict resolution. Whether addressing academic anxiety, social adjustment, or personal challenges, our counselors provide a safe space for every child.",
      services: [
        "Confidential one-on-one counseling for emotional & academic growth",
        "Group guidance sessions on self-esteem, peer pressure & resilience",
        "Adolescent development & transition mentorship for JSS learners",
        "Crisis intervention & stress management techniques",
      ],
      badgeColor: "bg-emerald-700 text-white",
    },
    {
      title: "Pastoral Care & Character Building",
      category: "Values & Moral Foundation",
      image: "/milimani-photos/assembly-quadrangle.jpg",
      description:
        "Character development is central to our school philosophy. Through weekly pastoral sessions, religious education (CRE/IRE), and moral values assemblies, we instill integrity, respect, empathy, responsibility, and spiritual grounding. Our teachers act as caring mentors who model positive behavior in and out of the classroom.",
      services: [
        "Weekly values-driven school assemblies & devotional reflections",
        "Interfaith religious education fostering tolerance & respect",
        "Class teacher mentorship & student welfare tracking",
        "Community outreach & service learning initiatives",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      title: "Anti-Bullying & Safe Haven Environment",
      category: "Child Protection & Safety",
      image: "/milimani-photos/bully-free-zone.jpg",
      description:
        "Every learner deserves to feel secure and valued at school. Milimani maintains a strict zero-tolerance policy against bullying, physical violence, verbal harassment, or exclusion. We foster an inclusive culture where kindness, empathy, and friendship are actively celebrated and rewarded.",
      services: [
        "Strict Zero-Tolerance Anti-Bullying Policy & protocol",
        "Peer buddy system pairing senior learners with new pupils",
        "Teacher-supervised playgrounds, corridors & bus transit",
        "Anonymous suggestion & help boxes across campus",
      ],
      badgeColor: "bg-brand-blue text-white",
    },
    {
      title: "Mindfulness & Emotional Intelligence Programs",
      category: "Self-Awareness & Wellness",
      image: "/milimani-photos/kindergarten-study-desk.jpg",
      description:
        "Incorporating emotional intelligence (EQ) exercises into the daily timetable. Learners practice mindfulness techniques, deep breathing exercises, self-reflection journaling, and positive self-affirmation routines to manage exam stress and enhance focus.",
      services: [
        "Daily morning mindfulness & focus exercises",
        "Emotional regulation & anger management tools",
        "Positive reinforcement & Student of the Month recognition",
        "Workshops on healthy screen time & sleep hygiene",
      ],
      badgeColor: "bg-purple-600 text-white",
    },
    {
      title: "Parent-Teacher Wellness Partnerships",
      category: "Family Support & Collaboration",
      image: "/milimani-photos/campus-entrance-courtyard.jpg",
      description:
        "Child wellbeing is a shared responsibility between school and home. We hold regular parent-teacher conferences, mental health seminars, and open-door consultation hours to help parents understand child psychology, positive discipline, and academic encouragement.",
      services: [
        "Regular termly Parent-Teacher Consultations & Academic Days",
        "Parenting workshops on positive discipline & child psychology",
        "Open communication lines between parents & guidance counselors",
        "Family counseling referrals & community health partnerships",
      ],
      badgeColor: "bg-brand-yellow text-brand-charcoal",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-800 to-brand-green text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Pastoral Care & Mental Wellness
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Mental Wellbeing & Counseling
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Prioritizing the psychological health, emotional balance, character transformation, and safety of every learner.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-emerald-100 shadow-card space-y-4 text-center max-w-4xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700 mx-auto">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-black text-brand-charcoal">
            A Supportive & Caring Environment
          </h2>
          <p className="text-gray-600 text-base leading-relaxed font-medium">
            Academic success is only possible when a child feels safe, emotionally secure, and genuinely cared for. At Milimani Kitengela Junior Academy, our pastoral care framework ensures every student receives personal attention, moral guidance, and professional counseling whenever needed.
          </p>
        </div>
      </section>

      {/* Detailed Wellbeing Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {wellbeingPillars.map((pillar, idx) => (
          <div
            key={pillar.title}
            className={`bg-white rounded-3xl border-2 border-emerald-100 shadow-card hover:shadow-poster transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md group">
              <Image
                src={pillar.image}
                alt={`Milimani Kitengela Junior Academy Pastoral Care & Wellbeing - ${pillar.title} in Kitengela`}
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
                <p className="text-xs font-black uppercase text-emerald-700 tracking-wider">
                  Support Services & Frameworks:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pillar.services.map((s) => (
                    <div key={s} className="flex items-start gap-2 text-xs font-bold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{s}</span>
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

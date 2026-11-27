import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Award,
  Calendar,
  Clock,
  CheckCircle2,
  Users,
  BookOpen,
  Music,
  Compass,
  Laptop,
  Globe,
  ArrowRight,
} from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Clubs & Co-Curricular Programs | Milimani Kitengela Junior Academy",
  description:
    "Explore student clubs at Milimani Kitengela Junior Academy: National Chess Club, Scouting, Journalism, STEM & Robotics, Performing Arts, Debate, and Environmental Conservation.",
  keywords: [
    "School clubs in Kitengela",
    "Chess club Kitengela",
    "STEM robotics school Kenya",
    "Music and drama school Kitengela",
    "Scouting movement Kitengela schools",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/clubs-and-programs/",
  },
  openGraph: {
    title: "Clubs & Co-Curricular Societies | Milimani Kitengela Junior Academy",
    description:
      "Vibrant student societies nurturing holistic talents beyond the classroom in Kitengela.",
    url: "https://milimaniacademy.sc.ke/clubs-and-programs/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/digital-coding-lab.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy STEM and Robotics Club",
      },
    ],
  },
};

export default function ClubsAndProgramsPage() {
  const clubsList = [
    {
      id: "chess",
      title: "National Chess Club",
      category: "Strategic Thinking & Mind Sports",
      image: "/milimani-photos/national-chess-champions.jpg",
      description:
        "The Milimani Chess Club is one of our flagship co-curricular activities. Learners are trained by certified chess coaches in tactical foresight, opening strategies, middle-game tactics, and endgame mastery. Our team proudly represents Milimani Academy at national chess championships across Kenya.",
      schedule: "Every Tuesday & Thursday (3:30 PM - 4:40 PM)",
      outcomes: [
        "Fosters critical thinking & spatial reasoning",
        "Enhances concentration & academic discipline",
        "Participation in National School Championships (e.g. Alliance High School)",
        "Trophies, certificates & national ranking points",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      id: "scouting",
      title: "Scouting & Girl Guides Movement",
      category: "Character & Outdoor Leadership",
      image: "/milimani-photos/sports-field-wide.jpg",
      description:
        "Instilling patriotism, self-reliance, leadership, outdoor survival, and community service. Scouts learn knot-tying, camping skills, first aid response, outdoor navigation, and participate in regional jamborees and national parade events.",
      schedule: "Every Wednesday (3:30 PM - 4:40 PM)",
      outcomes: [
        "First aid certification & emergency preparedness",
        "Character building, teamwork & civic duty",
        "Annual camping trips & hiking expeditions",
        "Participation in national public parades and honors",
      ],
      badgeColor: "bg-brand-green text-white",
    },
    {
      id: "journalism",
      title: "Journalism & Digital Media Club",
      category: "Communication & Public Speaking",
      image: "/milimani-photos/kindergarten-multimedia-room.jpg",
      description:
        "Empowering young storytellers, aspiring journalists, news anchors, and writers. Members produce the termly school newsletter, record student podcasts, conduct interviews, write articles, and practice broadcast presentation skills.",
      schedule: "Every Friday (3:30 PM - 4:40 PM)",
      outcomes: [
        "Public speaking & articulate expression",
        "Interview technique & investigative writing",
        "Publishing termly school newsletter & magazine",
        "Basic photography & video editing skills",
      ],
      badgeColor: "bg-brand-blue text-white",
    },
    {
      id: "stem",
      title: "STEM & Robotics Innovators",
      category: "Technology & Scientific Inquiry",
      image: "/milimani-photos/digital-coding-lab.jpg",
      description:
        "Designed for curious minds passionate about science, engineering, and digital creation. Students build simple robotic models, experiment with basic circuits, learn block-based coding (Scratch), and tackle real-world environmental science projects.",
      schedule: "Every Monday & Wednesday (3:30 PM - 4:40 PM)",
      outcomes: [
        "Block-based coding & algorithmic logic",
        "Hands-on electronics & kit robotics assembly",
        "Annual STEM Exhibition & Science Fair competitions",
        "Problem-solving for sustainable community solutions",
      ],
      badgeColor: "bg-brand-yellow text-brand-charcoal",
    },
    {
      id: "music",
      title: "Performing Arts: Music, Dance & Drama",
      category: "Creativity & Cultural Heritage",
      image: "/milimani-photos/assembly-quadrangle.jpg",
      description:
        "Nurturing musical expression, traditional dance, instrument playing (keyboards, recorder, drums), and theatrical acting. Our music and drama troupe regularly performs at national Kenya Music Festivals and school celebrations.",
      schedule: "Every Tuesday & Friday (3:30 PM - 4:40 PM)",
      outcomes: [
        "Vocal training & choir performances",
        "Instrumental mastery (Keyboard, Guitar, Percussion)",
        "Traditional Kenyan folk dance & verse recitation",
        "National Music Festival participation & trophies",
      ],
      badgeColor: "bg-purple-600 text-white",
    },
    {
      id: "debate",
      title: "Debate & Public Speaking Forum",
      category: "Logic & Parliamentary Debate",
      image: "/milimani-photos/school-library.jpg",
      description:
        "Developing sharp argument formulation, research skills, rebuttal techniques, and parliamentary debate etiquette. Learners discuss contemporary global issues, environmental sustainability, ethics, and youth leadership.",
      schedule: "Every Thursday (3:30 PM - 4:40 PM)",
      outcomes: [
        "Confidence before large audiences",
        "Analytical thinking & structured argumentation",
        "Inter-school debate competitions in Kajiado County",
        "Vocabulary enrichment & persuasive delivery",
      ],
      badgeColor: "bg-indigo-600 text-white",
    },
    {
      id: "environment",
      title: "Environmental Conservation & Agriculture Club",
      category: "Sustainability & Green Practices",
      image: "/milimani-photos/sports-field-ground.jpg",
      description:
        "Teaching ecological responsibility and sustainable farming practices under CBC guidelines. Students manage the school organic vegetable garden, tree-planting projects, waste recycling drives, and environmental awareness campaigns.",
      schedule: "Every Monday (3:30 PM - 4:40 PM)",
      outcomes: [
        "Hands-on organic farming & crop cultivation",
        "Tree planting & environmental conservation",
        "Waste sorting & recycling initiatives",
        "Understanding CBC Agriculture & Nutrition practicals",
      ],
      badgeColor: "bg-emerald-700 text-white",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Page Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Co-Curricular Enrichment
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Clubs & Societies
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Empowering Milimani learners to discover passions, build leadership skills, and excel beyond the academic classroom.
          </p>
        </div>
      </section>

      {/* Intro Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-gray-100 shadow-card space-y-4 text-center max-w-4xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-black text-brand-charcoal">
            Holistic Talent Nurturing
          </h2>
          <p className="text-gray-600 text-base leading-relaxed font-medium">
            At Milimani Kitengela Junior Academy, co-curricular activities are an integral pillar of our educational model. Every student is encouraged to join at least two clubs each term to develop balanced cognitive, creative, physical, and social capabilities.
          </p>
        </div>
      </section>

      {/* In-Depth Club Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {clubsList.map((club, idx) => (
          <div
            key={club.id}
            id={club.id}
            className={`bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md group">
              <Image
                src={club.image}
                alt={`Milimani Kitengela Junior Academy Co-Curricular Club - ${club.title} in Kitengela`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-black px-3.5 py-1 rounded-full shadow-md ${club.badgeColor}`}>
                  {club.category}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black text-brand-charcoal">
                {club.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {club.description}
              </p>

              <div className="bg-brand-cream p-4 rounded-2xl border border-gray-200/80 flex items-center gap-2 text-xs font-bold text-brand-charcoal">
                <Clock className="w-4 h-4 text-brand-red shrink-0" />
                <span>Weekly Schedule: {club.schedule}</span>
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-black uppercase text-brand-red tracking-wider">
                  Key Skills Developed & Achievements:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {club.outcomes.map((out) => (
                    <div key={out} className="flex items-start gap-2 text-xs font-bold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Poster Callout Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

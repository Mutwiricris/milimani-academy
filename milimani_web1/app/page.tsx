"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Trophy,
  Users,
  CheckCircle2,
  Phone,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Laptop,
  HeartHandshake,
  Star,
  Award,
  ChevronRight,
  ChevronDown,
  Calendar,
  MapPin,
  Clock,
  Send,
  Bus,
  Utensils,
  Music,
  Compass,
  MessageSquare,
  HelpCircle,
} from "lucide-react";

import { HeroCarousel } from "@/components/home/HeroCarousel";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";
import { ReceptionIntakeCard } from "@/components/ui/ReceptionIntakeCard";

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [quickForm, setQuickForm] = useState({
    parentName: "",
    phone: "",
    email: "",
    grade: "Kindergarten",
    message: "",
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const academicLevels = [
    {
      title: "Kindergarten & Reception Class",
      age: "Ages 3 - 5 Years",
      badge: "Early Years CBC",
      badgeColor: "bg-brand-green text-white",
      description:
        "A gentle, play-based introduction to learning. Developing foundational motor skills, communication, independence, and social interaction.",
      href: "/academics/kindergarten",
      image: "/milimani-photos/kindergarten-classroom-tables.jpg",
      highlights: ["No School Uniform Needed", "Motor & Social Development", "Interactive Play Area"],
    },
    {
      title: "Primary School",
      age: "Grade 1 - 6",
      badge: "Lower & Upper Primary",
      badgeColor: "bg-brand-red text-white",
      description:
        "Comprehensive CBC learning empowering learners with critical thinking, literacy, numeracy, science, creative arts, and moral values.",
      href: "/academics/primary",
      image: "/milimani-photos/primary-classroom-books.jpg",
      highlights: ["Continuous CBC Assessment", "ICT & Computer Science", "Co-Curricular Clubs"],
    },
    {
      title: "Junior Secondary (JSS)",
      age: "Grade 7 - 9",
      badge: "JSS Excellence",
      badgeColor: "bg-brand-blue text-white",
      description:
        "Advanced CBC pathways in Science, STEM, Social Studies, Languages, and Creative Arts equipped with modern science & computer laboratories.",
      href: "/academics/junior-secondary",
      image: "/milimani-photos/jss-science-lab.jpg",
      highlights: ["STEM Science Labs", "Digital Computing Hub", "Career & Leadership Prep"],
    },
  ];

  const whyChooseUs = [
    {
      icon: CheckCircle2,
      title: "Affordable & Transparent Fees",
      desc: "High quality private CBC education with competitive, family-friendly fee structures.",
    },
    {
      icon: ShieldCheck,
      title: "Conducive & Safe Environment",
      desc: "Secure, spacious campus with modern classrooms, play parks, and 24/7 security.",
    },
    {
      icon: Users,
      title: "Child-Centred Learning",
      desc: "Personalized attention ensuring every learner discovers and develops their unique talents.",
    },
    {
      icon: Laptop,
      title: "Digital & ICT Learning",
      desc: "Fully equipped computer lab integrating modern technology and digital literacy into daily lessons.",
    },
    {
      icon: Trophy,
      title: "Co-Curricular & Sports",
      desc: "Chess, swimming, football, martial arts, drama, music, and scouting programs.",
    },
    {
      icon: HeartHandshake,
      title: "Pastoral Care & Guidance",
      desc: "Dedicated mental wellbeing, spiritual guidance, and student support systems.",
    },
  ];

  const facilities = [
    {
      icon: Laptop,
      title: "Modern ICT Laboratory",
      desc: "Workstations equipped with educational software, desktop computers, and high-speed internet.",
    },
    {
      icon: BookOpen,
      title: "Science & STEM Labs",
      desc: "Dedicated apparatus for Junior Secondary physics, chemistry, and biology practical work.",
    },
    {
      icon: Bus,
      title: "School Transport Service",
      desc: "Safe, well-maintained bus fleet servicing Kitengela and surrounding residential routes.",
    },
    {
      icon: Utensils,
      title: "Hygienic Dining Hall",
      desc: "Balanced, nutritious lunches and snacks prepared daily by professional kitchen staff.",
    },
    {
      icon: Trophy,
      title: "Sports & Athletics Grounds",
      desc: "Spacious sports fields for football, track events, swimming, and martial arts.",
    },
    {
      icon: ShieldCheck,
      title: "24/7 Secure Campus",
      desc: "Fenced perimeter, CCTV monitoring, and security personnel ensuring child safety.",
    },
  ];

  const coCurriculars = [
    { title: "National Chess Competitions", subtitle: "Strategic thinking & national level tournaments" },
    { title: "Football & Swimming", subtitle: "Physical endurance, teamwork & agility" },
    { title: "Scouting & Girl Guides", subtitle: "Discipline, leadership & outdoor survival skills" },
    { title: "Journalism & Media Club", subtitle: "Creative writing, public speaking & reporting" },
    { title: "Music, Dance & Drama", subtitle: "Performing arts, choir & cultural festivals" },
    { title: "STEM & Robotics Club", subtitle: "Science experiments & basic programming logic" },
  ];

  const testimonials = [
    {
      quote:
        "Milimani Academy has provided an exceptional foundation for my daughter. Her confidence, reading fluency, and digital literacy have grown immensely.",
      name: "Mrs. Wanjiku Kimani",
      role: "Parent of Grade 4 Pupil",
    },
    {
      quote:
        "The Reception Class intake was smooth. The decision to not mandate uniforms for 3-year-olds made my son feel comfortable from day one!",
      name: "Mr. David Omondi",
      role: "Reception Class Parent",
    },
    {
      quote:
        "The Junior Secondary (JSS) science and computer laboratories are well-equipped. The teachers are dedicated and supportive.",
      name: "Eng. Grace Njoroge",
      role: "Parent of Grade 7 Learner",
    },
  ];

  const faqs = [
    {
      q: "What age levels are accepted at Milimani Kitengela Junior Academy?",
      a: "We accept children starting from 3 years old in our Reception Program, Kindergarten (PP1 & PP2), Lower & Upper Primary (Grade 1 - 6), and Junior Secondary School (JSS Grade 7 - 9).",
    },
    {
      q: "Is school uniform required for Reception Class learners?",
      a: "No! As highlighted in our Reception Class Intake notice, no formal school uniform is required for 3-year-olds in reception. Comfortable play wear is permitted.",
    },
    {
      q: "What curriculum does Milimani Academy follow?",
      a: "We are 100% compliant with the Kenyan Competency-Based Curriculum (CBC), focusing on practical skills, digital literacy, critical thinking, values, and co-curricular talents.",
    },
    {
      q: "Does the school provide transport services in Kitengela?",
      a: "Yes, we operate a safe, reliable fleet of school buses and vans covering major residential estates across Kitengela and surrounding areas.",
    },
  ];

  const stats = [
    { label: "CBC Compliance", value: "100%" },
    { label: "Happy Learners", value: "500+" },
    { label: "Dedicated Educators", value: "35+" },
    { label: "Co-Curricular Clubs", value: "12+" },
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* 1. ANIMATED HERO CAROUSEL WITH BOTTOM QUICK-LINK BANNER */}
      <HeroCarousel />

      {/* 2. WELCOME & PHILOSOPHY OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-gray-100 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 bg-brand-red/10 border border-brand-red/20 px-4 py-1.5 rounded-full text-xs font-black text-brand-red">
              <Sparkles className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
              <span>Top-Rated Private School in Kitengela</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-brand-charcoal leading-tight">
              Milimani Kitengela Junior Academy: Private CBC School in Kitengela
            </h1>

            <p className="text-gray-700 text-base leading-relaxed font-medium">
              Searching for the top private schools in Kitengela? Milimani Kitengela Junior Academy is a premier private educational institution dedicated to providing qualitative, child-centred Competency-Based Curriculum (CBC) from Reception Class (3 yrs+) to Junior Secondary School (Grade 7-9 JSS).
            </p>

            <p className="text-gray-600 text-sm leading-relaxed font-medium">
              We create a safe, stimulating learning environment where learners develop critical thinking, digital literacy, moral values, and physical agility through sports and co-curricular programs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 font-bold text-xs text-brand-charcoal">
                <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                <span>Qualified & TSC-Certified Teachers</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-xs text-brand-charcoal">
                <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                <span>Modern Science & Computer Labs</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-xs text-brand-charcoal">
                <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                <span>Safe Transport Coverage in Kitengela</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-xs text-brand-charcoal">
                <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                <span>Affordable & Family-Friendly Fees</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="bg-gradient-red text-white font-extrabold px-6 py-3 rounded-full text-sm shadow-pill-red hover:scale-105 transition-transform"
              >
                Learn More About Us
              </Link>
              <Link
                href="/choose"
                className="bg-brand-yellow text-brand-charcoal font-black px-6 py-3 rounded-full text-sm shadow-md hover:bg-yellow-300 transition-colors"
              >
                Why Choose Milimani
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border-4 border-white shadow-poster group">
              <Image
                src="/milimani-photos/campus-building-angle.jpg"
                alt="Milimani Kitengela Junior Academy new phase modern tuition block and campus architecture in Kitengela, Kenya"
                title="Milimani Kitengela Junior Academy New Phase Tuition Block"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="bg-brand-yellow text-brand-charcoal font-black text-xs uppercase px-3 py-1 rounded-full w-max mb-1">
                  Kitengela Campus
                </span>
                <p className="text-lg font-black">Spacious & Safe School Grounds</p>
                <p className="text-xs text-gray-200">Next to Milimani Area, Kitengela</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POSTER ADMISSION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>

      {/* 3B. SCHOOLS IN KITENGELA SEO AUTHORITY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-brand-charcoal text-white rounded-3xl p-8 sm:p-12 border-2 border-slate-700 shadow-poster space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-brand-red" />
              Kitengela School Guide
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Looking for the Best Schools in Kitengela?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
              When choosing among private schools in Kitengela, parents look for a modern learning environment, strong CBC foundation, verified child safety, and reliable bus transport. Here is how Milimani Kitengela Junior Academy leads:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-brand-yellow transition-all space-y-3">
              <div className="w-10 h-10 rounded-full bg-brand-green/20 flex items-center justify-center text-brand-yellow font-black">
                1
              </div>
              <h3 className="font-extrabold text-lg text-white">Reception &amp; Kindergarten</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Play-based early learning for children from age 3 with zero uniform pressure, sensory motor discovery, and a dedicated adventure play park.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-brand-yellow transition-all space-y-3">
              <div className="w-10 h-10 rounded-full bg-brand-red/20 flex items-center justify-center text-brand-yellow font-black">
                2
              </div>
              <h3 className="font-extrabold text-lg text-white">CBC Primary School</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Grade 1 to 6 CBC curriculum with continuous formative assessments, digital computer lessons, creative arts, and national chess mastery.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-brand-yellow transition-all space-y-3">
              <div className="w-10 h-10 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-yellow font-black">
                3
              </div>
              <h3 className="font-extrabold text-lg text-white">Junior Secondary (JSS)</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Fully equipped integrated science practical laboratories (Physics, Chemistry, Biology) and computer lab in newly built multi-storey tuition wings.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-brand-yellow transition-all space-y-3">
              <div className="w-10 h-10 rounded-full bg-brand-yellow/20 flex items-center justify-center text-brand-yellow font-black">
                4
              </div>
              <h3 className="font-extrabold text-lg text-white">School Bus Transport</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Supervised yellow bus fleet servicing Kitengela town, Milimani, Acacia, Yukos, EPZ, Noonkopir, and Chuna estates with door-to-door safety.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <MapPin className="w-4 h-4 text-brand-yellow" />
              <span>Next to Milimani Area, off Namanga Road, Kitengela</span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/choose"
                className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-brand-yellow hover:text-white transition-colors"
              >
                <span>Read Full School Comparison</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACADEMIC DIVISIONS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="bg-brand-red/10 text-brand-red text-xs font-black uppercase px-4 py-1.5 rounded-full border border-brand-red/20">
            Our Educational Pathways
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-charcoal">
            Academic Excellence at Milimani
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            From early childhood reception class to junior secondary school, we nurture well-rounded leaders equipped for the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {academicLevels.map((level) => (
            <div
              key={level.title}
              className="bg-white rounded-3xl overflow-hidden border-2 border-gray-100 shadow-card hover:shadow-poster transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={level.image}
                  alt={`Milimani Kitengela Junior Academy - ${level.title} in Kitengela, Kenya`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-extrabold px-3 py-1 rounded-full shadow-md ${level.badgeColor}`}>
                    {level.badge}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                    {level.age}
                  </span>
                  <h3 className="text-xl font-extrabold text-brand-charcoal group-hover:text-brand-red transition-colors">
                    {level.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    {level.description}
                  </p>

                  <div className="pt-2 space-y-1">
                    {level.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 text-xs font-bold text-gray-700">
                        <span className="text-brand-green">✓</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={level.href}
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-red hover:text-brand-red-dark pt-4 border-t border-gray-100"
                >
                  <span>Explore Program Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RECEPTION CLASS INTAKE POSTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ReceptionIntakeCard />
      </section>

      {/* 6. WHY CHOOSE MILIMANI GRID */}
      <section className="bg-gradient-to-b from-white to-brand-cream py-16 border-y border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full shadow-sm">
              The Milimani Advantage
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-charcoal">
              Why Parents Choose Milimani Academy
            </h2>
            <p className="text-gray-600 text-base max-w-2xl mx-auto">
              We combine academic rigor with strong moral foundation, modern digital tools, and vibrant co-curricular activities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-card hover:shadow-poster transition-all duration-300 space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CAMPUS FACILITIES SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="bg-brand-green/10 text-brand-green text-xs font-black uppercase px-4 py-1.5 rounded-full border border-brand-green/30">
            Modern Campus Infrastructure
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand-charcoal">
            Equipped for Excellence
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            State-of-the-art facilities designed to foster scientific curiosity, digital literacy, physical fitness, and student comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((fac) => {
            const Icon = fac.icon;
            return (
              <div
                key={fac.title}
                className="bg-white p-7 rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-yellow/30 flex items-center justify-center text-brand-charcoal">
                  <Icon className="w-6 h-6 text-brand-red" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-charcoal">
                  {fac.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  {fac.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-8">
          <Link
            href="/facilities"
            className="inline-flex items-center gap-2 bg-brand-charcoal text-white font-bold px-8 py-3.5 rounded-full text-sm hover:bg-gray-800 transition-colors shadow-md"
          >
            <span>Explore All Campus Facilities</span>
            <ArrowRight className="w-4 h-4 text-brand-yellow" />
          </Link>
        </div>
      </section>

      {/* 8. CO-CURRICULAR & CLUBS */}
      <section className="bg-gradient-to-r from-brand-charcoal via-slate-900 to-brand-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1 rounded-full">
              Talent & Skill Development
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white">
              Vibrant Co-Curricular Programs
            </h2>
            <p className="text-gray-300 text-sm font-medium">
              Beyond academics, we empower learners to discover their passions through sports, science, arts, and leadership clubs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coCurriculars.map((cc) => (
              <div
                key={cc.title}
                className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 hover:border-brand-yellow transition-all space-y-2"
              >
                <div className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center text-white font-bold text-xs">
                  ★
                </div>
                <h3 className="text-lg font-bold text-brand-yellow">{cc.title}</h3>
                <p className="text-xs text-gray-200 font-medium">{cc.subtitle}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/clubs-and-programs"
              className="inline-flex items-center gap-2 bg-brand-red text-white font-bold px-8 py-3.5 rounded-full text-sm hover:bg-brand-red-dark transition-colors shadow-lg"
            >
              <span>View All School Clubs</span>
              <ArrowRight className="w-4 h-4 text-brand-yellow" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. STATS COUNTER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-red rounded-3xl p-8 sm:p-12 text-white shadow-poster">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            {stats.map((stat, i) => (
              <div key={stat.label} className={i !== 0 ? "pt-4 md:pt-0" : ""}>
                <div className="text-4xl sm:text-6xl font-black text-brand-yellow tracking-tight">
                  {stat.value}
                </div>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white/90 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. PARENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full shadow-sm">
            Parent Feedback
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-brand-charcoal">
            What Parents Say About Milimani
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-card space-y-4 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1 text-brand-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed font-medium italic">
                "{t.quote}"
              </p>
              <div className="pt-4 border-t border-gray-100">
                <p className="font-extrabold text-sm text-brand-charcoal">{t.name}</p>
                <p className="text-xs font-bold text-brand-red">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS (FAQ) SNIPPET */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="bg-brand-red/10 text-brand-red text-xs font-black uppercase px-4 py-1.5 rounded-full border border-brand-red/20">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-charcoal">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border-2 border-gray-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-extrabold text-base text-brand-charcoal focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-red shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`px-6 pb-6 text-sm text-gray-600 border-t border-gray-100 leading-relaxed font-medium pt-3 ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-6">
          <Link href="/faq" className="text-xs font-bold text-brand-red hover:underline">
            View All Frequently Asked Questions →
          </Link>
        </div>
      </section>

      {/* 12. QUICK ADMISSION INQUIRY FORM */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-4 border-brand-red/20 shadow-poster space-y-6">
          <div className="text-center space-y-2">
            <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-3 py-1 rounded-full">
              Instant Online Registration
            </span>
            <h2 className="text-3xl font-black text-brand-charcoal">
              Submit a Quick Admission Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium">
              Fill in the form below and our admissions representative will contact you promptly.
            </p>
          </div>

          {formSubmitted ? (
            <div className="bg-brand-green/10 border-2 border-brand-green p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" />
              <h3 className="text-xl font-bold text-brand-green">
                Inquiry Submitted Successfully!
              </h3>
              <p className="text-sm text-gray-700">
                Thank you for considering Milimani Academy. We will get in touch with you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={quickForm.parentName}
                    onChange={(e) => setQuickForm({ ...quickForm, parentName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={quickForm.phone}
                    onChange={(e) => setQuickForm({ ...quickForm, phone: e.target.value })}
                    placeholder="07XX XXX XXX"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={quickForm.email}
                    onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Grade Applying For *
                  </label>
                  <select
                    value={quickForm.grade}
                    onChange={(e) => setQuickForm({ ...quickForm, grade: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red font-medium"
                  >
                    <option value="Reception Class (3 yrs+)">Reception Class (3 yrs+)</option>
                    <option value="PP1 / PP2 Kindergarten">PP1 / PP2 Kindergarten</option>
                    <option value="Grade 1 - 3 (Lower Primary)">Grade 1 - 3 (Lower Primary)</option>
                    <option value="Grade 4 - 6 (Upper Primary)">Grade 4 - 6 (Upper Primary)</option>
                    <option value="Grade 7 - 9 (JSS)">Grade 7 - 9 (Junior Secondary JSS)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Additional Notes
                </label>
                <textarea
                  rows={2}
                  value={quickForm.message}
                  onChange={(e) => setQuickForm({ ...quickForm, message: e.target.value })}
                  placeholder="Questions or special requests..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-red text-white font-extrabold py-3.5 px-6 rounded-full shadow-pill-red hover:shadow-poster transition-all text-sm flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-brand-yellow" />
                <span>Submit Admission Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 13. FINAL CALL TO ACTION */}
      <section className="max-w-5xl mx-auto px-4 text-center space-y-6 py-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-4 border-brand-red/20 shadow-poster space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black text-brand-charcoal uppercase">
            Ready to Give Your Child the Best Education?
          </h2>
          <p className="text-gray-600 text-base max-w-xl mx-auto font-medium">
            Contact our admissions team or visit our Kitengela campus today to tour our facilities and enroll for the upcoming term.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/admissions"
              className="bg-gradient-red text-white font-extrabold px-8 py-3.5 rounded-full shadow-pill-red hover:scale-105 transition-all text-sm"
            >
              Enroll Online Now
            </Link>
            <Link
              href="/contact"
              className="bg-brand-charcoal text-white font-bold px-8 py-3.5 rounded-full hover:bg-gray-800 transition-colors text-sm"
            >
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

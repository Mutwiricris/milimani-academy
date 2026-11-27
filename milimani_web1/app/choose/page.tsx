import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Trophy, Users, Laptop, HeartHandshake, Bus, Sparkles, ArrowRight } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Best Schools in Kitengela | Why Parents Choose Milimani Junior Academy",
  description:
    "Comparing schools in Kitengela? Discover why Milimani Kitengela Junior Academy ranks among the best schools in Kitengela: 100% CBC compliance, affordable fees, national chess champions, STEM laboratories, safe bus fleet, and bully-free campus.",
  keywords: [
    "schools in kitengela",
    "best schools in kitengela",
    "top schools in kitengela",
    "private schools in kitengela",
    "list of schools in kitengela",
    "Why choose Milimani Academy",
    "Kitengela school comparison",
    "Top private junior school Kajiado",
    "Affordable private school Kitengela",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/choose/",
  },
  openGraph: {
    title: "Best Schools in Kitengela | Why Choose Milimani Kitengela Junior Academy",
    description:
      "Proven academic excellence, child-centred care, STEM labs, and safe student transport in Kitengela.",
    url: "https://milimaniacademy.sc.ke/choose/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/campus-building-wide.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy - Top School in Kitengela",
      },
    ],
  },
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

      {/* Visual Evidence Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1 rounded-full">
            Real Campus Life
          </span>
          <h2 className="text-3xl font-black text-brand-charcoal">
            See the Milimani Experience in Action
          </h2>
          <p className="text-gray-600 text-sm">
            Everything we promise is visible on our campus every day — from our modern science lab to our anti-bullying commitments and dedicated school buses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative h-64 rounded-3xl overflow-hidden border-4 border-white shadow-card group">
            <Image
              src="/milimani-photos/bully-free-zone.jpg"
              alt="Milimani Kitengela Junior Academy Official Bully-Free Safe Haven School Zone in Kitengela"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
              <span className="bg-brand-red text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full w-max mb-1">Safety First</span>
              <p className="font-bold text-sm">Official Bully-Free School Zone</p>
              <p className="text-xs text-brand-yellow">Zero tolerance against intimidation & exclusion</p>
            </div>
          </div>

          <div className="relative h-64 rounded-3xl overflow-hidden border-4 border-white shadow-card group">
            <Image
              src="/milimani-photos/transport-fleet-buses.jpg"
              alt="Milimani Kitengela Junior Academy Safe Yellow School Bus Fleet Serving Kitengela and Environs"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
              <span className="bg-brand-green text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full w-max mb-1">Reliable Logistics</span>
              <p className="font-bold text-sm">Dedicated Kitengela Bus Fleet</p>
              <p className="text-xs text-brand-yellow">Doorstep pick-up & drop-off coverage</p>
            </div>
          </div>

          <div className="relative h-64 rounded-3xl overflow-hidden border-4 border-white shadow-card group">
            <Image
              src="/milimani-photos/national-chess-champions.jpg"
              alt="Milimani Kitengela Junior Academy National Chess Champions with Trophies and Medals in Kitengela"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
              <span className="bg-brand-blue text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full w-max mb-1">Championship Pedigree</span>
              <p className="font-bold text-sm">National Chess Champions</p>
              <p className="text-xs text-brand-yellow">Excellence in Alliance High School tournaments</p>
            </div>
          </div>

          <div className="relative h-64 rounded-3xl overflow-hidden border-4 border-white shadow-card group">
            <Image
              src="/milimani-photos/jss-science-lab.jpg"
              alt="Milimani Kitengela Junior Academy State-of-the-Art JSS Science Laboratory in Kitengela"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
              <span className="bg-brand-purple text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full w-max mb-1">STEM Excellence</span>
              <p className="font-bold text-sm">State-of-the-Art Science Lab</p>
              <p className="text-xs text-brand-yellow">Hands-on physics, chemistry & biology</p>
            </div>
          </div>

          <div className="relative h-64 rounded-3xl overflow-hidden border-4 border-white shadow-card group">
            <Image
              src="/milimani-photos/kindergarten-playground.jpg"
              alt="Milimani Kitengela Junior Academy Early Childhood Development Kindergarten Play Park in Kitengela"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
              <span className="bg-brand-yellow text-brand-charcoal text-[10px] font-black uppercase px-2 py-0.5 rounded-full w-max mb-1">Early Childhood</span>
              <p className="font-bold text-sm">Child-Centred Playground</p>
              <p className="text-xs text-brand-yellow">Safe, colorful slides and gross motor skill play</p>
            </div>
          </div>

          <div className="relative h-64 rounded-3xl overflow-hidden border-4 border-white shadow-card group">
            <Image
              src="/milimani-photos/campus-building-wide.jpg"
              alt="Milimani Kitengela Junior Academy Multi-Story Modern Tuition Complex in Kitengela, Kajiado County"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
              <span className="bg-brand-red text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full w-max mb-1">Modern Campus</span>
              <p className="font-bold text-sm">Spacious Modern Classrooms</p>
              <p className="text-xs text-brand-yellow">Conducive, airy learning environments</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

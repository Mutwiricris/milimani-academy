"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ChevronRight, Sparkles, Heart } from "lucide-react";

export function ReceptionIntakeCard() {
  const skills = [
    "Motor Skills",
    "Communication Skills",
    "Independence",
    "Social Skills",
    "Coordination",
  ];

  return (
    <div className="relative w-full max-w-5xl mx-auto bg-gradient-to-br from-red-600 via-brand-red to-red-800 rounded-3xl p-6 sm:p-10 text-white shadow-poster overflow-hidden my-8 border-4 border-white/20">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Title */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1 rounded-full text-xs font-semibold text-brand-yellow border border-white/20">
          <Heart className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
          <span>Early Childhood Development</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white drop-shadow-md">
          RECEPTION CLASS INTAKE
        </h2>
        <p className="text-brand-yellow font-bold text-sm sm:text-base tracking-wide">
          A GENTLE START TO LEARNING FOR CHILDREN FROM 3 YEARS.
        </p>
      </div>

      {/* Grid of Reception Class Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="relative h-52 rounded-2xl overflow-hidden border-4 border-white shadow-lg group">
          <Image
            src="/milimani-photos/kindergarten-playground.jpg"
            alt="Milimani Kitengela Junior Academy Reception and Kindergarten Adventure Play Park in Kitengela"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="relative h-52 rounded-2xl overflow-hidden border-4 border-white shadow-lg group">
          <Image
            src="/milimani-photos/kindergarten-classroom-tables.jpg"
            alt="Milimani Kitengela Junior Academy Play-Based Early Childhood Development Classrooms in Kitengela"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="relative h-52 rounded-2xl overflow-hidden border-4 border-white shadow-lg group">
          <Image
            src="/milimani-photos/kindergarten-multimedia-room.jpg"
            alt="Milimani Kitengela Junior Academy Interactive Early Learning Multimedia Room in Kitengela"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Two Column Section: Children Develop vs Reception Program Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* White Skill Box */}
        <div className="bg-white text-brand-charcoal p-6 rounded-2xl shadow-xl border-2 border-brand-yellow">
          <h3 className="text-xl font-extrabold text-brand-red mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-yellow fill-brand-yellow" />
            <span>Children develop:</span>
          </h3>
          <ul className="space-y-3">
            {skills.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-2 font-bold text-sm text-gray-800"
              >
                <ChevronRight className="w-5 h-5 text-brand-red shrink-0" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Red Program Info Box */}
        <div className="bg-black/30 backdrop-blur-md p-6 rounded-2xl border border-white/20 flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-lg font-bold text-brand-yellow mb-2">
              Not ready for full school yet?
            </h4>
            <p className="text-sm text-white/95 leading-relaxed font-medium">
              Our reception program helps young children develop essential life and learning skills in a fun, safe, and supportive environment.
            </p>
          </div>

          <div className="bg-brand-yellow/20 border border-brand-yellow/40 p-3 rounded-xl">
            <p className="text-xs sm:text-sm font-extrabold text-brand-yellow">
              NB: No school uniform required.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10">
            <div className="text-center sm:text-left">
              <span className="text-[11px] font-bold text-white/80 uppercase">
                For More Info / Enrollment:
              </span>
              <a
                href="tel:+254112792933"
                className="flex items-center justify-center sm:justify-start gap-1.5 text-xl font-black text-brand-yellow hover:underline"
              >
                <Phone className="w-5 h-5" />
                <span>0112 792 933</span>
              </a>
            </div>
            <Link
              href="/academics/kindergarten"
              className="bg-white text-brand-red font-bold text-xs px-4 py-2.5 rounded-full hover:bg-gray-100 transition-colors shadow-md"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

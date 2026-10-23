"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";

export function PosterAdmissionCard() {
  return (
    <div className="relative w-full max-w-5xl mx-auto bg-gradient-to-b from-rose-50 via-white to-red-50 rounded-3xl p-6 sm:p-10 border-4 border-brand-red/20 shadow-poster overflow-hidden my-8">
      {/* Top Header Badge */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 bg-brand-red text-white text-xs sm:text-sm font-extrabold uppercase px-4 py-1.5 rounded-full shadow-md tracking-wider">
          <Sparkles className="w-4 h-4 text-brand-yellow" />
          <span>Milimani Kitengela Junior Academy</span>
        </div>
        <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-brand-red uppercase drop-shadow-sm">
          ADMISSION <span className="bg-brand-yellow text-brand-charcoal px-3 py-0.5 rounded-lg text-2xl sm:text-4xl align-middle shadow-sm">in</span> PROGRESS
        </h2>
        <div className="inline-block bg-brand-green text-white font-bold text-sm sm:text-base uppercase px-6 py-1.5 rounded-full shadow-pill-green">
          INTO THE FOLLOWING CLASSES
        </div>
      </div>

      {/* Grid: Left Class Badges + Children Image & We Offer Callout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Grade Pill Badges */}
        <div className="lg:col-span-4 space-y-4">
          <Link
            href="/academics/kindergarten"
            className="block group bg-gradient-green text-white font-extrabold text-lg sm:text-xl py-3.5 px-6 rounded-full text-center shadow-pill-green hover:scale-105 transition-all border-2 border-white"
          >
            KINDERGARTEN
          </Link>

          <Link
            href="/academics/primary"
            className="block group bg-gradient-red text-white font-extrabold text-lg sm:text-xl py-3.5 px-6 rounded-full text-center shadow-pill-red hover:scale-105 transition-all border-2 border-white"
          >
            GRADE 1 - 6
          </Link>

          <Link
            href="/academics/junior-secondary"
            className="block group bg-gradient-blue text-white font-extrabold text-lg sm:text-xl py-3.5 px-6 rounded-full text-center shadow-pill-blue hover:scale-105 transition-all border-2 border-white"
          >
            GRADE 7 - 9 (JSS)
          </Link>
        </div>

        {/* Middle Column: Children Student Photo Showcase */}
        <div className="lg:col-span-4 relative flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-brand-yellow/30 p-3 border-4 border-brand-red/30 shadow-xl overflow-hidden group">
            <Image
              src="/milimani-photos/main-gate.jpg"
              alt="Milimani Kitengela Junior Academy Main Campus Gate & 2026 Admissions in Kitengela"
              fill
              sizes="(max-width: 640px) 256px, 320px"
              className="object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Right Column: "WE OFFER" Callout Box */}
        <div className="lg:col-span-4 bg-gradient-red text-white p-6 rounded-2xl shadow-xl relative border-2 border-brand-yellow/40">
          <div className="inline-block bg-brand-yellow text-brand-charcoal font-black text-sm uppercase px-4 py-1 rounded-r-full mb-4 shadow-sm">
            WE OFFER
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm font-bold">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
              <span>AFFORDABLE FEES</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
              <span>CONDUCIVE LEARNING ENVIRONMENT</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
              <span>CHILD-CENTRED LEARNING</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
              <span>CO-CURRICULAR ACTIVITIES</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-yellow shrink-0" />
              <span>QUALITATIVE EDUCATION</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Callout: Phone & Location */}
      <div className="mt-8 pt-6 border-t-2 border-dashed border-brand-red/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-brand-red text-white px-6 py-3 rounded-full shadow-lg border border-brand-yellow/30">
          <Phone className="w-6 h-6 text-brand-yellow animate-bounce" />
          <div>
            <p className="text-[10px] uppercase font-bold text-brand-yellow tracking-wider">
              FOR MORE ENQUIRIES CALL:
            </p>
            <a href="tel:+254112792933" className="text-xl sm:text-2xl font-black tracking-wide">
              0112 792 933
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 text-brand-charcoal font-bold text-sm sm:text-base">
          <MapPin className="w-5 h-5 text-brand-red shrink-0" />
          <span>Located Next to Milimani area, Kitengela</span>
        </div>

        <Link
          href="/admissions"
          className="inline-flex items-center gap-2 bg-brand-yellow text-brand-charcoal font-extrabold px-6 py-3 rounded-full shadow-md hover:bg-yellow-300 transition-colors"
        >
          <span>Apply Online</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

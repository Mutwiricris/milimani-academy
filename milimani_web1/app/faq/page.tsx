"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, ChevronDown, Sparkles, CheckCircle2, Phone } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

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
    {
      q: "What science and ICT facilities are available for JSS students?",
      a: "We have fully equipped science laboratories for physics, chemistry, biology, and agricultural science practicals, as well as a modern computer laboratory with desktop workstations and Scratch coding instruction.",
    },
    {
      q: "What co-curricular activities and sports are offered?",
      a: "Our programs include National Chess Competitions, Football, Swimming, Track & Field Athletics, Scouting, Journalism Club, Performing Arts (Music & Drama), and STEM Robotics.",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Help & Information
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Find answers to common questions about admissions, fees, transport, curriculum, and school uniform exemptions.
          </p>
        </div>
      </section>

      {/* Accordion FAQ Grid */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border-2 border-gray-100 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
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
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

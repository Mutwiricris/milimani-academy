"use client";

import React from "react";
import Image from "next/image";
import { Trophy, Calendar, MapPin, Award } from "lucide-react";

export function ChessAchievementCard() {
  return (
    <div className="relative w-full max-w-4xl mx-auto bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 rounded-3xl p-6 sm:p-10 text-white shadow-poster border-4 border-emerald-500/30 overflow-hidden my-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Image of Chess Student */}
        <div className="lg:col-span-5 relative h-72 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
          <Image
            src="/milimani-photos/national-chess-champions.jpg"
            alt="Milimani Kitengela Junior Academy National Chess Champions with Medals and Trophies in Kitengela"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
          <div className="absolute top-3 left-3 bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-brand-red" />
            <span>National Champions</span>
          </div>
        </div>

        {/* Right Column: Competition Details */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-bold uppercase">
            <Award className="w-4 h-4 text-brand-yellow" />
            <span>Co-Curricular Excellence</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white leading-tight">
            NATIONAL CHESS COMPETITIONS
          </h3>

          <p className="text-emerald-100 text-sm leading-relaxed font-medium">
            Milimani Academy students proudly represented our school at the prestigious National Chess Competitions, demonstrating exceptional strategic skill, critical thinking, and discipline.
          </p>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2 text-sm font-bold text-brand-yellow">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-white" />
              <span>Dates: 31st July to 4th August</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-white" />
              <span>Venue: @Alliance High School</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

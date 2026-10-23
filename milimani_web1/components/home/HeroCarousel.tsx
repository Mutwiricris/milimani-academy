"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Sparkles,
  ArrowRight,
  Smile,
} from "lucide-react";

interface SlideData {
  id: number;
  image: string;
  line1: string;
  highlightWord: string;
  line2: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

const slides: SlideData[] = [
  {
    id: 1,
    image: "/hero-carousel/slide-1.jpg",
    line1: "Play, learn",
    highlightWord: "and grow",
    line2: "together",
    subtitle: "Nurturing Future Leaders Through Holistic CBC Education",
    ctaText: "LEARN MORE",
    ctaLink: "/about",
  },
  {
    id: 2,
    image: "/hero-carousel/slide-2.jpg",
    line1: "Endeavour to",
    highlightWord: "excel",
    line2: "in every child",
    subtitle: "Qualitative Primary & Junior Secondary Education in Kitengela",
    ctaText: "EXPLORE ACADEMICS",
    ctaLink: "/academics/primary",
  },
  {
    id: 3,
    image: "/hero-carousel/slide-3.jpg",
    line1: "Gentle start for",
    highlightWord: "young",
    line2: "learners from 3 yrs",
    subtitle: "Admission in Progress for Reception & Kindergarten 2026",
    ctaText: "ENROLL NOW",
    ctaLink: "/admissions",
  },
];

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  return (
    <section className="relative w-full h-[calc(100vh-80px)] min-h-[600px] overflow-hidden bg-slate-950 text-white select-none">
      {/* Background Image Carousel with Smooth Fade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={currentSlide.image}
            alt="Milimani Kitengela Junior Academy"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Overlay Scrim for Optimal Text Readability */}
          <div className="absolute inset-0 bg-slate-950/60 backdrop-brightness-90"></div>
        </motion.div>
      </AnimatePresence>

      {/* Left Navigation Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-4 rounded-full bg-black/40 hover:bg-brand-red text-white transition-all border border-white/20 focus:outline-none"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Right Navigation Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-4 rounded-full bg-black/40 hover:bg-brand-red text-white transition-all border border-white/20 focus:outline-none"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Hero Centered Content */}
      <div className="relative z-20 max-w-5xl mx-auto h-full px-6 flex flex-col justify-center items-center text-center pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none drop-shadow-lg text-white">
              {currentSlide.line1}{" "}
              <span className="text-brand-yellow underline decoration-brand-red underline-offset-4">
                {currentSlide.highlightWord}
              </span>{" "}
              {currentSlide.line2}
            </h1>

            <p className="text-base sm:text-xl font-medium text-gray-200 tracking-wide max-w-2xl mx-auto drop-shadow-md">
              {currentSlide.subtitle}
            </p>

            <div className="pt-2">
              <Link
                href={currentSlide.ctaLink}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border-2 border-white text-white font-extrabold text-xs sm:text-sm uppercase tracking-widest hover:bg-white hover:text-brand-charcoal transition-all shadow-lg"
              >
                {currentSlide.ctaText}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-24 flex items-center gap-2 z-30">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === currentIndex ? "w-8 bg-brand-yellow" : "w-2.5 bg-white/50 hover:bg-white"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Integrated Quick-Link Banner */}
      <div className="absolute bottom-0 left-0 w-full z-30 bg-brand-charcoal/95 border-t border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 items-stretch text-white text-xs sm:text-sm font-bold">
          {/* Block 1: Kindergarten */}
          <Link
            href="/academics/kindergarten"
            className="flex items-center gap-3 px-6 py-4 border-b sm:border-b-0 sm:border-r border-white/10 hover:bg-white/5 transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-brand-green/20 text-brand-green flex items-center justify-center shrink-0 border border-brand-green/40">
              <Smile className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold uppercase text-white group-hover:text-brand-yellow transition-colors">
                KINDERGARTEN
              </p>
              <p className="text-[11px] font-medium text-gray-400">For 3 - 5½ years</p>
            </div>
          </Link>

          {/* Block 2: Primary */}
          <Link
            href="/academics/primary"
            className="flex items-center gap-3 px-6 py-4 border-b sm:border-b-0 sm:border-r border-white/10 hover:bg-white/5 transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-brand-red/20 text-brand-red flex items-center justify-center shrink-0 border border-brand-red/40">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold uppercase text-white group-hover:text-brand-yellow transition-colors">
                PRIMARY SCHOOL
              </p>
              <p className="text-[11px] font-medium text-gray-400">Grade 1 - 6 (5½ - 11 yrs)</p>
            </div>
          </Link>

          {/* Block 3: Secondary */}
          <Link
            href="/academics/junior-secondary"
            className="flex items-center gap-3 px-6 py-4 border-b sm:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0 border border-brand-blue/40">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold uppercase text-white group-hover:text-brand-yellow transition-colors">
                JUNIOR SECONDARY
              </p>
              <p className="text-[11px] font-medium text-gray-400">Grade 7 - 9 JSS</p>
            </div>
          </Link>

          {/* Block 4: Discover Milimani CTA */}
          <Link
            href="/choose"
            className="flex items-center justify-between px-6 py-4 bg-brand-green hover:bg-emerald-600 transition-colors text-white group shadow-lg"
          >
            <div>
              <p className="font-black uppercase tracking-wider text-white">DISCOVER MILIMANI</p>
              <p className="text-[11px] font-medium text-white/90">Why choose our school?</p>
            </div>
            <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}

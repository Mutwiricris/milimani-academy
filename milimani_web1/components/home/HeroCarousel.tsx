"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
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
  type: "video" | "image";
  src: string;
  badge?: string;
  line1: string;
  highlightWord: string;
  line2: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageAlt?: string;
}

const slides: SlideData[] = [
  {
    id: 1,
    type: "video",
    src: "/hero-carousel/campus-tour.mp4",
    badge: "Campus Video Tour",
    line1: "Experience life at",
    highlightWord: "Milimani",
    line2: "Academy",
    subtitle: "A Glimpse into Our Dynamic Campus, CBC Classrooms & Nurturing Environment",
    ctaText: "EXPLORE CAMPUS",
    ctaLink: "/facilities",
    imageAlt: "Milimani Kitengela Junior Academy campus video tour and modern school facilities",
  },
  {
    id: 2,
    type: "image",
    src: "/milimani-photos/campus-building-wide.jpg",
    badge: "100% CBC Curriculum",
    line1: "Play, learn",
    highlightWord: "and grow",
    line2: "together",
    subtitle: "Nurturing Future Leaders Through Holistic, Child-Centred CBC Education",
    ctaText: "LEARN MORE",
    ctaLink: "/about",
    imageAlt: "Milimani Kitengela Junior Academy new phase modern tuition complex and multi-storey campus architecture in Kitengela, Kenya",
  },
  {
    id: 3,
    type: "image",
    src: "/milimani-photos/kindergarten-playground.jpg",
    badge: "Reception & Kindergarten",
    line1: "Gentle start for",
    highlightWord: "young",
    line2: "learners from 3 yrs",
    subtitle: "No School Uniform Needed for 3-Year-Olds. Admission In Progress for 2026",
    ctaText: "ENROLL NOW",
    ctaLink: "/admissions",
    imageAlt: "Milimani Kitengela Junior Academy early childhood adventure play park and slides in Kitengela, Kenya",
  },
  {
    id: 4,
    type: "image",
    src: "/milimani-photos/transport-fleet-buses.jpg",
    badge: "Kitengela School Transport",
    line1: "Safe transport &",
    highlightWord: "modern",
    line2: "learning hubs",
    subtitle: "Dedicated Bus Fleet Covering Kitengela and Surrounding Residential Routes",
    ctaText: "OUR FACILITIES",
    ctaLink: "/facilities",
    imageAlt: "Milimani Kitengela Junior Academy safe yellow school bus fleet servicing Kitengela and surrounding estates",
  },
];

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Auto-play interval
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      nextSlide();
    } else if (distance < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentSlide = slides[currentIndex];

  return (
    <section
      className="relative w-full h-[calc(100vh-80px)] min-h-[640px] max-h-[920px] overflow-hidden bg-slate-950 text-white select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Campus Hero Showcase"
    >
      {/* Background Media with Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {currentSlide.type === "video" ? (
            <video
              src={currentSlide.src}
              poster="/milimani-photos/campus-building-wide.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="object-cover object-center w-full h-full pointer-events-none"
            />
          ) : (
            <Image
              src={currentSlide.src}
              alt={currentSlide.imageAlt || `Milimani Kitengela Junior Academy - ${currentSlide.badge || currentSlide.subtitle} in Kitengela, Kenya`}
              title={currentSlide.imageAlt || "Milimani Kitengela Junior Academy Campus"}
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
          )}
          {/* Dark Overlay Scrim for Optimal Text Readability */}
          <div className="absolute inset-0 bg-slate-950/65 backdrop-brightness-95"></div>
        </motion.div>
      </AnimatePresence>

      {/* Left Navigation Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-4 rounded-full bg-black/40 hover:bg-brand-red text-white transition-all border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-yellow cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Right Navigation Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-4 rounded-full bg-black/40 hover:bg-brand-red text-white transition-all border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-yellow cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Hero Centered Content */}
      <div className="relative z-20 max-w-5xl mx-auto h-full px-6 flex flex-col justify-center items-center text-center pb-32 sm:pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-4 sm:space-y-6"
          >
            {currentSlide.badge && (
              <div className="inline-flex items-center gap-2 bg-brand-red/90 text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-sm shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
                <span>{currentSlide.badge}</span>
              </div>
            )}

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tight leading-tight sm:leading-none drop-shadow-lg text-white">
              {currentSlide.line1}{" "}
              <span className="text-brand-yellow underline decoration-brand-red underline-offset-4">
                {currentSlide.highlightWord}
              </span>{" "}
              {currentSlide.line2}
            </h1>

            <p className="text-sm sm:text-lg lg:text-xl font-medium text-gray-200 tracking-wide max-w-2xl mx-auto drop-shadow-md">
              {currentSlide.subtitle}
            </p>

            <div className="pt-2">
              <Link
                href={currentSlide.ctaLink}
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3 sm:py-3.5 rounded-full border-2 border-white text-white font-extrabold text-xs sm:text-sm uppercase tracking-widest hover:bg-white hover:text-brand-charcoal transition-all shadow-lg active:scale-95"
              >
                {currentSlide.ctaText}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-28 sm:bottom-24 flex items-center gap-2 z-30">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === currentIndex ? "w-8 bg-brand-yellow" : "w-2.5 bg-white/50 hover:bg-white"
              }`}
              aria-label={`Go to Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Integrated Quick-Link Banner */}
      <div className="absolute bottom-0 left-0 w-full z-30 bg-brand-charcoal/95 border-t border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 items-stretch text-white text-xs sm:text-sm font-bold">
          {/* Block 1: Kindergarten */}
          <Link
            href="/academics/kindergarten"
            className="flex items-center gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-r border-b md:border-b-0 border-white/10 hover:bg-white/5 transition-colors group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-green/20 text-brand-green flex items-center justify-center shrink-0 border border-brand-green/40">
              <Smile className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <p className="font-extrabold uppercase text-white group-hover:text-brand-yellow transition-colors text-xs sm:text-sm">
                KINDERGARTEN
              </p>
              <p className="text-[10px] sm:text-[11px] font-medium text-gray-400">For 3 - 5½ yrs</p>
            </div>
          </Link>

          {/* Block 2: Primary */}
          <Link
            href="/academics/primary"
            className="flex items-center gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition-colors group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-red/20 text-brand-red flex items-center justify-center shrink-0 border border-brand-red/40">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <p className="font-extrabold uppercase text-white group-hover:text-brand-yellow transition-colors text-xs sm:text-sm">
                PRIMARY SCHOOL
              </p>
              <p className="text-[10px] sm:text-[11px] font-medium text-gray-400">Grade 1 - 6</p>
            </div>
          </Link>

          {/* Block 3: Secondary */}
          <Link
            href="/academics/junior-secondary"
            className="flex items-center gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-r border-white/10 hover:bg-white/5 transition-colors group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0 border border-brand-blue/40">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <p className="font-extrabold uppercase text-white group-hover:text-brand-yellow transition-colors text-xs sm:text-sm">
                JUNIOR SECONDARY
              </p>
              <p className="text-[10px] sm:text-[11px] font-medium text-gray-400">Grade 7 - 9 JSS</p>
            </div>
          </Link>

          {/* Block 4: Discover Milimani CTA */}
          <Link
            href="/choose"
            className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 bg-brand-green hover:bg-emerald-600 transition-colors text-white group shadow-lg"
          >
            <div>
              <p className="font-black uppercase tracking-wider text-white text-xs sm:text-sm">DISCOVER MILIMANI</p>
              <p className="text-[10px] sm:text-[11px] font-medium text-white/90">Why choose our school?</p>
            </div>
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}

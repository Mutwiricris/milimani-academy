"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  ArrowRight,
  Briefcase,
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Subtle Callout Header */}
        <div className="bg-slate-800/80 rounded-2xl p-6 sm:p-8 mb-12 border border-slate-700/60 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">
              Admission in Progress 2027
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Enroll Your Child at Milimani Academy Today
            </h3>
            <p className="text-slate-400 text-sm max-w-xl font-normal">
              Accepting applications for Reception Class (3 yrs+), Primary (Grade 1-6), and Junior Secondary (Grade 7-9 JSS).
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href="tel:+254112792933"
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span>0112 792 933</span>
            </a>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
            >
              <span>Apply Online</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Footer Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/images/logo3.png"
                alt="Milimani Kitengela Junior Academy Official Logo"
                width={44}
                height={44}
                className="object-contain"
              />
              <div>
                <h4 className="font-bold text-base text-white leading-tight">
                  MILIMANI KITENGELA
                </h4>
                <p className="text-xs text-red-400 font-medium uppercase tracking-wider">
                  JUNIOR ACADEMY
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed font-normal">
              Providing holistic, child-centred, and qualitative education in a safe, conducive learning environment in Kitengela.
            </p>

            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Next to Milimani Area, off Namanga Road, Kitengela, Kajiado County</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href="tel:+254112792933" className="hover:text-white">
                  +254 112 792 933
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a
                  href="mailto:milimanijuniorkitengela@gmail.com"
                  className="hover:text-white"
                >
                  milimanijuniorkitengela@gmail.com
                </a>
              </div>
            </div>

            {/* Social & Local Profile Links */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href="https://www.facebook.com/milimanikitengelajunioracademy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Milimani Kitengela Junior Academy on Facebook"
                className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-blue-700 text-slate-200 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
              >
                <span>Facebook</span>
              </a>
              <a
                href="https://wa.me/254112792933?text=Hello%20Milimani%20Kitengela%20Junior%20Academy%2C%20I%20would%20like%20to%20inquire%20about%202027%20admissions%20and%20fees."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Milimani Kitengela Junior Academy"
                className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-emerald-700 text-slate-200 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href="https://maps.google.com/?q=Milimani+Kitengela+Junior+Academy,Kitengela,Kenya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Milimani Kitengela Junior Academy on Google Maps"
                className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-red-700 text-slate-200 hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
              >
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Academic Levels */}
          <div>
            <h5 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2.5">
              Academic Levels
            </h5>
            <ul className="space-y-2.5 text-sm text-slate-400 font-normal">
              <li>
                <Link href="/academics/kindergarten" className="hover:text-white transition-colors">
                  Kindergarten & Reception Class
                </Link>
              </li>
              <li>
                <Link href="/academics/primary" className="hover:text-white transition-colors">
                  Primary School (Grade 1 - 6)
                </Link>
              </li>
              <li>
                <Link href="/academics/junior-secondary" className="hover:text-white transition-colors">
                  Junior Secondary School (Grade 7 - 9 JSS)
                </Link>
              </li>
              <li>
                <Link href="/digital-learning" className="hover:text-white transition-colors">
                  Digital Learning & Computer Hub
                </Link>
              </li>
              <li>
                <Link href="/sports" className="hover:text-white transition-colors">
                  Sports & National Chess Competitions
                </Link>
              </li>
              <li>
                <Link href="/clubs-and-programs" className="hover:text-white transition-colors">
                  Clubs & Co-Curricular
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h5 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2.5">
              Quick Resources
            </h5>
            <ul className="space-y-2.5 text-sm text-slate-400 font-normal">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Academy
                </Link>
              </li>
              <li>
                <Link href="/choose" className="hover:text-white transition-colors">
                  Why Choose Milimani
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-white transition-colors">
                  Campus Facilities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Milimani Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  News &amp; CBC Parent Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-white transition-colors">
                  Our Teaching Staff
                </Link>
              </li>
              <li>
                <Link href="/contact#careers" className="text-red-400 hover:underline flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Job Application Notice</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & HR */}
          <div className="space-y-4">
            <h5 className="text-sm font-semibold text-white uppercase tracking-wider border-l-2 border-red-600 pl-2.5">
              Newsletter
            </h5>
            <p className="text-slate-400 text-xs font-normal">
              Subscribe to receive official announcements, term updates, and intake notices.
            </p>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-600 pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-red-700 hover:bg-red-800 text-white p-1.5 rounded-md transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

            {submitted && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800 p-2.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you for subscribing!</span>
              </div>
            )}

            <div className="pt-2 border-t border-slate-800 text-xs">
              <span className="block text-slate-400 font-medium">HR Email:</span>
              <a
                href="mailto:hrmilimanikitengelajracademy@gmail.com"
                className="text-slate-300 hover:text-white underline break-all"
              >
                hrmilimanikitengelajracademy@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Milimani Kitengela Junior Academy. All Rights Reserved.</p>
          <p>Endeavour to Excel · Kitengela, Kenya</p>
        </div>
      </div>
    </footer>
  );
}

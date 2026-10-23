"use client";

import React from "react";
import { Mail, Briefcase, CheckCircle, ShieldCheck } from "lucide-react";

export function JobNoticeCard() {
  const roles = ["Teachers", "Drivers", "Chefs", "Support Staff"];

  return (
    <div id="careers" className="relative w-full max-w-4xl mx-auto bg-gradient-to-br from-brand-red-dark via-brand-red to-red-950 rounded-3xl p-6 sm:p-10 text-white shadow-poster border-4 border-brand-yellow/30 overflow-hidden my-8">
      {/* Top Notice Tag */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-6 border-b border-white/20 pb-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-brand-yellow" />
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            JOB APPLICATION NOTICE
          </h3>
        </div>
        <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-3 py-1 rounded-full shadow-sm">
          Official HR Notice
        </span>
      </div>

      <p className="text-gray-200 text-sm sm:text-base font-medium mb-6">
        Thank you for your interest in joining the team at Milimani Kitengela Junior Academy.
      </p>

      {/* Main Info Box */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8">
        <div className="md:col-span-7 space-y-4">
          <div className="bg-black/20 p-4 rounded-2xl border border-white/10 space-y-2 text-sm text-white/95">
            <p className="flex items-start gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
              <span>
                To ensure proper handling, we <strong>do not process applications via DM or social media</strong>. Please submit your CV directly through the provided HR email address below.
              </span>
            </p>
            <p className="text-xs text-gray-300 italic pt-1">
              If any available opportunities arise matching your qualifications, you shall receive a direct response from our HR department.
            </p>
          </div>
        </div>

        <div className="md:col-span-5 bg-amber-50 text-brand-charcoal p-5 rounded-2xl shadow-lg border-2 border-brand-yellow">
          <h4 className="font-extrabold text-brand-red text-base mb-3 uppercase tracking-wide">
            Open Roles Include:
          </h4>
          <ul className="space-y-2">
            {roles.map((role) => (
              <li key={role} className="flex items-center gap-2 font-bold text-sm">
                <CheckCircle className="w-4 h-4 text-brand-red" />
                <span>{role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* HR Email Contact Footer */}
      <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-brand-yellow/40 text-center space-y-3">
        <p className="text-sm font-bold text-gray-200">
          Feel free to drop your CV & Credentials via:
        </p>
        <a
          href="mailto:hrmilimanikitengelajracademy@gmail.com"
          className="inline-flex items-center gap-2 bg-brand-yellow text-brand-charcoal font-black text-sm sm:text-lg px-6 py-3 rounded-full hover:bg-yellow-300 transition-all shadow-lg break-all"
        >
          <Mail className="w-5 h-5 text-brand-red shrink-0" />
          <span>hrmilimanikitengelajracademy@gmail.com</span>
        </a>
      </div>
    </div>
  );
}

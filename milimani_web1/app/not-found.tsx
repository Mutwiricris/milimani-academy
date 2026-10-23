import React from "react";
import Link from "next/link";
import { GraduationCap, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border-2 border-brand-red/20 shadow-poster text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-brand-yellow/30 flex items-center justify-center text-brand-charcoal mx-auto">
          <GraduationCap className="w-8 h-8 text-brand-red" />
        </div>

        <div className="space-y-2">
          <span className="text-4xl font-black text-brand-red">404</span>
          <h2 className="text-2xl font-black text-brand-charcoal">
            Page Not Found
          </h2>
          <p className="text-sm text-gray-600 font-medium">
            The page you are looking for does not exist or has been relocated.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-gradient-red text-white font-extrabold text-xs px-8 py-3.5 rounded-full shadow-pill-red hover:scale-105 transition-transform"
          >
            <Home className="w-4 h-4 text-brand-yellow" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

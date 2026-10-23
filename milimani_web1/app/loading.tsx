import React from "react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-cream/90 backdrop-blur-md transition-all duration-300">
      <div className="relative flex flex-col items-center space-y-4 p-6 text-center">
        {/* Animated Spinner Ring */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
          <div className="absolute inset-0 rounded-full border-4 border-brand-red border-t-transparent animate-spin"></div>
        </div>

        {/* Brand Text */}
        <div className="space-y-1">
          <p className="text-base font-extrabold text-brand-red uppercase tracking-wider">
            MILIMANI KITENGELA
          </p>
          <p className="text-xs font-semibold text-brand-charcoal">
            JUNIOR ACADEMY
          </p>
          <p className="text-[11px] text-gray-500 font-medium italic animate-pulse">
            Loading page...
          </p>
        </div>
      </div>
    </div>
  );
}

import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-cream/90 backdrop-blur-md transition-all duration-300"
    >
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
        <div className="absolute inset-0 rounded-full border-4 border-brand-red border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import { Camera, Sparkles } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export default function GalleryPage() {
  const images = [
    { src: "/assets/images/gallery/instagram-7.jpg", title: "National Chess Competitions" },
    { src: "/assets/images/gallery/instagram-8.jpg", title: "Classroom Learning & Activities" },
    { src: "/assets/images/gallery/instagram-9.jpg", title: "Sports & Athletics Day" },
    { src: "/assets/images/gallery/instagram-10.jpg", title: "Early Childhood Reception Class" },
    { src: "/assets/images/gallery/instagram-11.jpg", title: "Digital Learning & Computer Hub" },
    { src: "/assets/images/gallery/instagram-12.jpg", title: "Co-Curricular Clubs & Events" },
  ];

  return (
    <div className="space-y-16 py-8">
      <section className="bg-gradient-red text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Life in Photos
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Milimani Photo Gallery
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Highlights from campus life, academic sessions, competitions, and celebrations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className="group relative h-64 sm:h-72 rounded-3xl overflow-hidden border-4 border-white shadow-card hover:shadow-poster transition-all duration-300"
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                <span className="bg-brand-yellow text-brand-charcoal text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full w-max mb-1">
                  Milimani Gallery
                </span>
                <h3 className="font-extrabold text-base">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

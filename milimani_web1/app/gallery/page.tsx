"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, Sparkles, X, ChevronLeft, ChevronRight, Eye, ExternalLink } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

interface GalleryItem {
  src: string;
  title: string;
  category: "all" | "campus" | "classrooms" | "sports" | "innovation" | "safety";
  categoryLabel: string;
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      src: "/milimani-photos/campus-building-wide.jpg",
      title: "Main Tuition Complex - East Wing",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/main-gate.jpg",
      title: "Grand Entrance & Secure Campus Gate",
      category: "safety",
      categoryLabel: "Safety & Transport",
    },
    {
      src: "/milimani-photos/kindergarten-playground.jpg",
      title: "Outdoor Adventure Playpark & Slides",
      category: "sports",
      categoryLabel: "Sports & Playgrounds",
    },
    {
      src: "/milimani-photos/transport-fleet-buses.jpg",
      title: "Fleet of Modern School Buses & Vans",
      category: "safety",
      categoryLabel: "Safety & Transport",
    },
    {
      src: "/milimani-photos/jss-science-lab.jpg",
      title: "Junior Secondary Science & STEM Laboratory",
      category: "innovation",
      categoryLabel: "Labs & Innovation",
    },
    {
      src: "/milimani-photos/digital-coding-lab.jpg",
      title: "Digital ICT & Computer Coding Lab",
      category: "innovation",
      categoryLabel: "Labs & Innovation",
    },
    {
      src: "/milimani-photos/national-chess-champions.jpg",
      title: "National Chess Champions & Tactical Training",
      category: "innovation",
      categoryLabel: "Labs & Innovation",
    },
    {
      src: "/milimani-photos/school-library.jpg",
      title: "School Resource & Reading Library",
      category: "classrooms",
      categoryLabel: "Classrooms & Learning",
    },
    {
      src: "/milimani-photos/campus-building-angle.jpg",
      title: "Modern Multi-Storey Academic Wings",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/campus-panoramic.jpg",
      title: "Panoramic Campus Grounds & Classrooms",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/campus-aerial-view.jpg",
      title: "Campus Courtyard & Academic Buildings",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/assembly-quadrangle.jpg",
      title: "Central Assembly Quadrangle & Parade Ground",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/admin-wing.jpg",
      title: "Administration Wing & Staff Reception",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/campus-entrance-courtyard.jpg",
      title: "Paved Administration Courtyard",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/campus-quadrangle-corner.jpg",
      title: "Courtyard Walkways & Shaded Breezeways",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/admin-quadrangle-sky.jpg",
      title: "Academic Blocks Under Kitengela Skies",
      category: "campus",
      categoryLabel: "Campus & Architecture",
    },
    {
      src: "/milimani-photos/bully-free-zone.jpg",
      title: "Official Bully-Free & Child Safety Zone",
      category: "safety",
      categoryLabel: "Safety & Transport",
    },
    {
      src: "/milimani-photos/sports-field-wide.jpg",
      title: "Full-Size Football Pitch & Athletics Track",
      category: "sports",
      categoryLabel: "Sports & Playgrounds",
    },
    {
      src: "/milimani-photos/sports-field-ground.jpg",
      title: "Spacious Green Outfield for Physical Education",
      category: "sports",
      categoryLabel: "Sports & Playgrounds",
    },
    {
      src: "/milimani-photos/sports-field-campus.jpg",
      title: "Sports Grounds with Campus Architecture",
      category: "sports",
      categoryLabel: "Sports & Playgrounds",
    },
    {
      src: "/milimani-photos/kindergarten-classroom-tables.jpg",
      title: "Early Years Interactive Activity Tables",
      category: "classrooms",
      categoryLabel: "Classrooms & Learning",
    },
    {
      src: "/milimani-photos/kindergarten-classroom-boards.jpg",
      title: "CBC Thematic Learning & Illustrated Display Boards",
      category: "classrooms",
      categoryLabel: "Classrooms & Learning",
    },
    {
      src: "/milimani-photos/kindergarten-study-desk.jpg",
      title: "Focused Study & Early Reading Desks",
      category: "classrooms",
      categoryLabel: "Classrooms & Learning",
    },
    {
      src: "/milimani-photos/kindergarten-multimedia-room.jpg",
      title: "Digital Audio-Visual Room with Smart Display",
      category: "classrooms",
      categoryLabel: "Classrooms & Learning",
    },
    {
      src: "/milimani-photos/kindergarten-learning-area.jpg",
      title: "Montessori Early Discovery & Play Station",
      category: "classrooms",
      categoryLabel: "Classrooms & Learning",
    },
    {
      src: "/milimani-photos/primary-classroom-books.jpg",
      title: "CBC Primary Reading Desk & Reference Material",
      category: "classrooms",
      categoryLabel: "Classrooms & Learning",
    },
  ];

  const categories = [
    { id: "all", label: "All Photos", count: galleryItems.length },
    { id: "campus", label: "Campus & Grounds", count: galleryItems.filter((g) => g.category === "campus").length },
    { id: "classrooms", label: "Classrooms & Early Years", count: galleryItems.filter((g) => g.category === "classrooms").length },
    { id: "sports", label: "Sports & Playgrounds", count: galleryItems.filter((g) => g.category === "sports").length },
    { id: "innovation", label: "Labs & Innovation", count: galleryItems.filter((g) => g.category === "innovation").length },
    { id: "safety", label: "Safety & Transport", count: galleryItems.filter((g) => g.category === "safety").length },
  ];

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      if (e.key === "Escape") {
        setSelectedImage(null);
      } else if (e.key === "ArrowLeft") {
        const idx = filteredItems.findIndex((it) => it.src === selectedImage.src);
        if (idx > 0) setSelectedImage(filteredItems[idx - 1]);
        else setSelectedImage(filteredItems[filteredItems.length - 1]);
      } else if (e.key === "ArrowRight") {
        const idx = filteredItems.findIndex((it) => it.src === selectedImage.src);
        if (idx < filteredItems.length - 1) setSelectedImage(filteredItems[idx + 1]);
        else setSelectedImage(filteredItems[0]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, filteredItems]);

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-red" />
            New Phase Campus Tour &amp; Facilities
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Milimani Photo Gallery
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Explore authentic, high-definition photographs of our newly completed multi-storey tuition complex, STEM science labs, adventure play parks, digital coding hub, bus fleet, and athletic fields in Kitengela.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-brand-red text-white shadow-md scale-105"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filteredItems.map((img, i) => (
            <figure
              key={img.src + i}
              itemScope
              itemType="https://schema.org/ImageObject"
              onClick={() => setSelectedImage(img)}
              className="group relative h-72 sm:h-80 rounded-3xl overflow-hidden border-4 border-white shadow-card hover:shadow-poster transition-all duration-300 cursor-pointer bg-gray-100 m-0"
            >
              <meta itemProp="contentUrl" content={`https://milimaniacademy.sc.ke${img.src}`} />
              <meta itemProp="thumbnailUrl" content={`https://milimaniacademy.sc.ke${img.src}`} />
              <meta itemProp="name" content={`Milimani Kitengela Junior Academy - ${img.title}`} />
              <meta itemProp="description" content={`Authentic campus photograph of Milimani Kitengela Junior Academy: ${img.title} located in Kitengela, Kajiado County, Kenya.`} />
              <meta itemProp="license" content="https://milimaniacademy.sc.ke/contact/" />
              <meta itemProp="acquireLicensePage" content="https://milimaniacademy.sc.ke/contact/" />
              <Image
                src={img.src}
                alt={`Milimani Kitengela Junior Academy new phase modern campus - ${img.title} in Kitengela, Kenya`}
                title={`Milimani Kitengela Junior Academy - ${img.title}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-108 transition-transform duration-500"
              />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-85 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-white">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="bg-brand-yellow text-brand-charcoal text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    {img.categoryLabel}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
                <h3 itemProp="caption" className="font-extrabold text-sm sm:text-base leading-snug drop-shadow-sm">
                  {img.title}
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-brand-charcoal rounded-3xl overflow-hidden border border-white/20 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[55vh] sm:h-[70vh] w-full bg-black">
              <Image
                src={selectedImage.src}
                alt={`Milimani Kitengela Junior Academy Campus Photo - ${selectedImage.title} in Kitengela, Kenya`}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-contain"
                priority
              />

              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const idx = filteredItems.findIndex((it) => it.src === selectedImage.src);
                  if (idx > 0) setSelectedImage(filteredItems[idx - 1]);
                  else setSelectedImage(filteredItems[filteredItems.length - 1]);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-brand-red text-white flex items-center justify-center transition-all border border-white/20 z-10 cursor-pointer"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const idx = filteredItems.findIndex((it) => it.src === selectedImage.src);
                  if (idx < filteredItems.length - 1) setSelectedImage(filteredItems[idx + 1]);
                  else setSelectedImage(filteredItems[0]);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-brand-red text-white flex items-center justify-center transition-all border border-white/20 z-10 cursor-pointer"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors border border-white/20 z-10 cursor-pointer"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-slate-900 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="bg-brand-yellow text-brand-charcoal text-[11px] font-black uppercase px-3 py-1 rounded-full mb-1 inline-block">
                  {selectedImage.categoryLabel}
                </span>
                <h3 className="text-white font-extrabold text-lg sm:text-xl">
                  {selectedImage.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={selectedImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase px-4 py-2.5 rounded-full transition-all border border-white/20 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Original Image</span>
                </a>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="bg-brand-red hover:bg-brand-red/90 text-white text-xs font-black uppercase px-5 py-2.5 rounded-full transition-all cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Poster Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

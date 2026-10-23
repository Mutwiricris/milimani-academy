import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Laptop,
  BookOpen,
  Trophy,
  ShieldCheck,
  Bus,
  Utensils,
  CheckCircle2,
  Sparkles,
  MapPin,
} from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata = {
  title: "Campus Facilities | Milimani Kitengela Junior Academy",
  description:
    "Explore our state-of-the-art campus facilities: Computer Lab, JSS Science Labs, Library, Transport Fleet, Dining Hall, and Sports Fields.",
};

export default function FacilitiesPage() {
  const facilityList = [
    {
      title: "Computer Laboratory & Digital ICT Hub",
      category: "Digital Learning & STEM",
      image: "/assets/images/school-life/facilities/ict-lab.jpg",
      description:
        "Our digital ICT lab is equipped with modern desktop workstations, high-speed fiber internet connection, interactive touch displays, and child-filtered web access. Learners from Kindergarten to JSS receive structured hands-on computer literacy, Scratch programming logic, touch typing, and digital research instruction.",
      specs: [
        "Individual desktop workstations for every learner during sessions",
        "High-speed fiber connectivity with strict parental filter security",
        "Digital CBC software, e-learning video modules & Scratch coding",
        "Uninterrupted power supply (UPS) backup systems",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      title: "Junior Secondary (JSS) Science Laboratories",
      category: "Practical STEM Inquiry",
      image: "/assets/images/school-life/facilities/science-lab.jpg",
      description:
        "Specifically designed to meet the rigorous practical demands of the Junior Secondary CBC science curriculum. Equipped for physics, chemistry, biology, and agricultural science experiments with safety fume hoods, microscopes, specimen sets, and chemical apparatus under instructor supervision.",
      specs: [
        "Fully equipped biology, chemistry & physics apparatus",
        "Digital compound microscopes & interactive science kits",
        "Emergency eye-wash stations, fire extinguishers & safety gear",
        "Dedicated practical demonstration tables for class experiments",
      ],
      badgeColor: "bg-brand-blue text-white",
    },
    {
      title: "Multi-Resource Library & Digital Learning Center",
      category: "Literacy & Independent Research",
      image: "/assets/images/school-life/facilities/library.jpg",
      description:
        "A quiet, air-conditioned sanctuary fostering a lifelong love for reading. Featuring thousands of CBC-approved textbooks, storybooks, reference encyclopedias, children's fiction, and digital tablet readers for guided reading hours.",
      specs: [
        "Over 5,000 CBC aligned textbooks & storybook titles",
        "Separate early-years reading corner with colorful seating",
        "Digital tablet e-library access for advanced research",
        "Quiet study zones & group discussion tables",
      ],
      badgeColor: "bg-brand-green text-white",
    },
    {
      title: "School Transport Fleet",
      icon: Bus,
      category: "Safe & Timely Commute",
      image: "/assets/images/school-life/facilities/transport.jpg",
      description:
        "We operate a fleet of modern, well-maintained school buses and vans equipped with speed governors, seatbelts for every child, first aid kits, and experienced, certified drivers accompanied by trained bus attendants for morning pickup and evening drop-offs across Kitengela and surrounding routes.",
      specs: [
        "Comprehensive coverage across Kitengela, Milimani, and environs",
        "Speed-governed, NTSA certified vehicles with seatbelts on all seats",
        "Dedicated bus attendants assisting young learners during pickup/drop-off",
        "Direct phone communications with transport supervisors",
      ],
      badgeColor: "bg-brand-yellow text-brand-charcoal",
    },
    {
      title: "Hygienic Dining Hall & Commercial Kitchen",
      category: "Nutrition & Health",
      image: "/assets/images/resource/1.png",
      description:
        "Proper nutrition is essential for growing minds. Our spacious, sparkling clean dining hall serves freshly prepared, hot, balanced meals daily. Menus are carefully designed by nutritionists to include essential proteins, whole grains, fresh vegetables, and seasonal fruits.",
      specs: [
        "Certified professional chef and kitchen staff adhering to public health standards",
        "Nutritious hot mid-morning snacks & lunch menus",
        "Clean, filtered drinking water stations throughout the campus",
        "Special dietary accommodations for learners with health requirements",
      ],
      badgeColor: "bg-emerald-700 text-white",
    },
    {
      title: "Sports Complex, Swimming Pool & Playgrounds",
      category: "Physical Fitness & Recreation",
      image: "/assets/images/resource/2.png",
      description:
        "Our expansive outdoor sports complex features a regulation football pitch, basketball court, athletics sprint tracks, martial arts studio, and a supervised, temperature-filtered swimming pool with certified lifeguards on duty.",
      specs: [
        "Standard size football field & athletics running track",
        "Supervised swimming pool with certified lifeguards & changing rooms",
        "Child-safe kindergarten play park with padded rubber mats",
        "Basketball & volleyball courts",
      ],
      badgeColor: "bg-purple-600 text-white",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            World-Class Infrastructure
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Our Campus Facilities
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Providing modern laboratories, ICT computer hubs, library resources, safe transport, and sporting complexes in Kitengela.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {facilityList.map((fac, idx) => (
          <div
            key={fac.title}
            className={`bg-white rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md group">
              <Image
                src={fac.image}
                alt={fac.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-black px-3.5 py-1 rounded-full shadow-md ${fac.badgeColor}`}>
                  {fac.category}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black text-brand-charcoal">
                {fac.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {fac.description}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-black uppercase text-brand-red tracking-wider">
                  Facility Specifications & Safety Features:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {fac.specs.map((sp) => (
                    <div key={sp} className="flex items-start gap-2 text-xs font-bold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{sp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Poster Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

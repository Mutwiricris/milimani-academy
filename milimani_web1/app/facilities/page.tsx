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
  title: "Campus Facilities & Infrastructure | Milimani Kitengela Junior Academy",
  description:
    "Explore our modern campus facilities in Kitengela: STEM Science Lab, Digital Computer Hub, School Bus Fleet, Early Years Adventure Play Park, Grass Sports Grounds, and 24/7 Security.",
  keywords: [
    "School facilities in Kitengela",
    "Kitengela school transport bus fleet",
    "School computer lab Kitengela",
    "School science laboratory Kitengela",
    "Kindergarten playground Kitengela",
    "Safe private school campus Kajiado",
  ],
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/facilities/",
  },
  openGraph: {
    title: "Campus Facilities & New Phase Tuition Complex | Milimani Kitengela Junior Academy",
    description:
      "Modern new phase tuition complex, STEM science labs, digital computing hub, school bus fleet, and extensive sports grounds in Kitengela.",
    url: "https://milimaniacademy.sc.ke/facilities/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/transport-fleet-buses.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy School Bus Fleet and Logistics",
      },
    ],
  },
};

export default function FacilitiesPage() {
  const facilityList = [
    {
      title: "New Phase Multi-Storey Tuition Complex",
      category: "Modern Campus Architecture",
      image: "/milimani-photos/campus-building-wide.jpg",
      description:
        "Our newly completed tuition complex is a landmark in Kitengela education. Designed with wide multi-storey corridors, spacious naturally ventilated classrooms, modern administrative suites, and specialized learning wings that holistically support CBC Primary and Junior Secondary School (JSS) learners.",
      specs: [
        "Spacious multi-storey tuition blocks with natural lighting and cross-ventilation",
        "Dedicated subject wings and classrooms for Junior Secondary (JSS) pathways",
        "Modern hygienic student washrooms and clean drinking water points",
        "Paved scenic walkways connecting primary, kindergarten, and secondary wings",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      title: "Computer Laboratory & Digital ICT Hub",
      category: "Digital Learning & STEM",
      image: "/milimani-photos/digital-coding-lab.jpg",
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
      image: "/milimani-photos/jss-science-lab.jpg",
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
      title: "Multi-Resource Library & Learning Center",
      category: "Literacy & Independent Research",
      image: "/milimani-photos/school-library.jpg",
      description:
        "A quiet, air-conditioned sanctuary fostering a lifelong love for reading. Featuring thousands of CBC-approved textbooks, storybooks, reference encyclopedias, children's fiction, and guided reading areas.",
      specs: [
        "Over 5,000 CBC aligned textbooks & storybook titles",
        "Separate early-years reading corner with colorful seating",
        "Wide collection of African folklore and children's literature",
        "Quiet study zones & group discussion tables",
      ],
      badgeColor: "bg-brand-green text-white",
    },
    {
      title: "School Transport Fleet",
      icon: Bus,
      category: "Safe & Timely Commute",
      image: "/milimani-photos/transport-fleet-buses.jpg",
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
      title: "Kindergarten Outdoor Play Park",
      category: "Early Childhood Motor Development",
      image: "/milimani-photos/kindergarten-playground.jpg",
      description:
        "A dedicated, brightly colored adventure playground with multi-level climbing towers, gentle slides, tunnels, and soft sand play designed to cultivate coordination, balance, and cooperative peer play for our 3 to 5-year-old learners.",
      specs: [
        "Multi-station climbing towers & curved slides",
        "Soft sandpit & child-safe play zones",
        "Constant teacher and attendant supervision during play intervals",
        "Separate from upper primary playing fields for maximum safety",
      ],
      badgeColor: "bg-emerald-700 text-white",
    },
    {
      title: "Expansive Sports Grounds & Athletics Field",
      category: "Physical Fitness & Recreation",
      image: "/milimani-photos/sports-field-wide.jpg",
      description:
        "Our expansive outdoor sports grounds feature a full-size football pitch, athletics sprint lanes, ball games courts, and open fields for inter-house games, physical education, and outdoor scouting exercises.",
      specs: [
        "Full-size grass football pitch & sprint tracks",
        "Inter-house sports championship hosting facilities",
        "Supervised ball drills, games, and physical education",
        "Panoramic view of the school buildings and compound",
      ],
      badgeColor: "bg-purple-600 text-white",
    },
    {
      title: "Secure Campus Main Gate & Reception Entrance",
      category: "Campus Safety & Controlled Access",
      image: "/milimani-photos/main-gate.jpg",
      description:
        "Milimani Kitengela Junior Academy prioritizes learner safety above all else. Our perimeter is secured with a modern gated entrance, 24/7 security personnel, visitor check-in protocols, and child-safe boundary fencing.",
      specs: [
        "Manned entrance gates with visitor verification procedures",
        "Secure perimeter walls and child protection protocols",
        "Dedicated pedestrian and vehicle drop-off access zones",
        "Conveniently situated next to Milimani area, Kitengela",
      ],
      badgeColor: "bg-brand-red text-white",
    },
    {
      title: "Assembly Quadrangle & Modern Classroom Complex",
      category: "Academic Community & Daily Assemblies",
      image: "/milimani-photos/assembly-quadrangle.jpg",
      description:
        "Our paved central assembly square serves as the heartbeat of the academy — where students gather for morning devotions, flag ceremonies, school announcements, and celebrations beneath our spacious three-story classroom block.",
      specs: [
        "Paved quadrangle with class line markings for morning assembly",
        "Multi-story modern building with airy, natural-lit CBC classrooms",
        "Landscaped green hedges and shaded tree perimeters",
        "Certified Bully-Free Zone environment for all learners",
      ],
      badgeColor: "bg-indigo-700 text-white",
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
            <figure
              itemScope
              itemType="https://schema.org/ImageObject"
              className="lg:col-span-5 relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md group m-0"
            >
              <meta itemProp="contentUrl" content={`https://milimaniacademy.sc.ke${fac.image}`} />
              <meta itemProp="name" content={`Milimani Kitengela Junior Academy - ${fac.title}`} />
              <meta itemProp="description" content={fac.description} />
              <Image
                src={fac.image}
                alt={`Milimani Kitengela Junior Academy new campus - ${fac.title} in Kitengela, Kenya`}
                title={`Milimani Kitengela Junior Academy - ${fac.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-black px-3.5 py-1 rounded-full shadow-md ${fac.badgeColor}`}>
                  {fac.category}
                </span>
              </div>
            </figure>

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

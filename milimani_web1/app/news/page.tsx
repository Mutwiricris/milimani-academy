import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, BookOpen, ArrowRight, Trophy, GraduationCap, Clock } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export const metadata: Metadata = {
  title: "School News & CBC Parent Guides | Milimani Kitengela Junior Academy",
  description:
    "Read 2027 admissions updates, CBC Junior Secondary (JSS) guides, Reception & PP1 age guidelines, and chess highlights from Milimani Kitengela Junior Academy.",
  alternates: {
    canonical: "https://milimaniacademy.sc.ke/news/",
  },
  openGraph: {
    title: "School News & CBC Parent Guides | Milimani Kitengela Junior Academy",
    description:
      "Helpful CBC parent guides, 2027 term dates, admissions checklists, and school news from Kitengela.",
    url: "https://milimaniacademy.sc.ke/news/",
    type: "website",
    images: [
      {
        url: "/milimani-photos/campus-building-wide.jpg",
        width: 1920,
        height: 1080,
        alt: "Milimani Kitengela Junior Academy Campus News & CBC Guides",
      },
    ],
  },
};

export default function NewsPage() {
  const articles = [
    {
      id: "how-jss-works-cbc",
      category: "CBC Parent Guide",
      date: "December 2026",
      readTime: "4 min read",
      title: "How Junior Secondary School (Grade 7–9 JSS) Works Under Kenya's CBC",
      image: "/milimani-photos/jss-science-lab.jpg",
      excerpt:
        "A practical guide for Kitengela parents transitioning learners from Grade 6 into Junior Secondary School: core learning areas, integrated science lab practicals, and KNEC school-based assessments.",
      body: [
        "Under Kenya's Competency-Based Curriculum (CBC), learners transition from Upper Primary (Grade 6) into Junior Secondary School (Grades 7, 8, and 9). Unlike the former 8-4-4 system, JSS emphasizes hands-on STEM inquiry, pre-technical skills, digital literacy, and continuous formative assessments.",
        "At Milimani Kitengela Junior Academy, JSS learners study in our modern multi-storey tuition complex with dedicated Physics, Chemistry, and Biology lab practicals as well as structured desktop computer coding sessions.",
        "Parents evaluating JSS schools in Kitengela should verify three essentials: a functional integrated science laboratory, TSC-registered subject specialists, and consistent assessment tracking ahead of Senior School pathway selection.",
      ],
      ctaHref: "/academics/junior-secondary",
      ctaLabel: "Explore JSS Program",
    },
    {
      id: "reception-pp1-age-guide",
      category: "Early Childhood",
      date: "December 2026",
      readTime: "3 min read",
      title: "What Age Should Your Child Start Reception Class or PP1 in Kenya?",
      image: "/milimani-photos/kindergarten-playground.jpg",
      excerpt:
        "Understanding KICD age recommendations for Reception (3 years+), PP1 (4 years), and PP2 (5 years)—and why a play-based, uniform-free Reception year builds lasting confidence.",
      body: [
        "In Kenya's CBC structure, Pre-Primary 1 (PP1) is designed for learners turning 4 years old, followed by PP2 at age 5 and Grade 1 at age 6. Children aged 3 years benefit greatly from a gentle Reception Class (Playgroup) year before PP1.",
        "At Milimani Kitengela Junior Academy, our Reception Class focuses on fine and gross motor skills, social interaction, communication, and independence—with no mandatory school uniform so 3-year-olds feel relaxed and at home.",
        "Our dedicated outdoor adventure play park and colorful classroom activity tables ensure early learners fall in love with school from day one.",
      ],
      ctaHref: "/academics/kindergarten",
      ctaLabel: "Explore Kindergarten & Reception",
    },
    {
      id: "2027-admissions-checklist",
      category: "Admissions & Term Dates",
      date: "December 2026",
      readTime: "3 min read",
      title: "2027 Admissions Checklist & School Transport Zones in Kitengela",
      image: "/milimani-photos/transport-fleet-buses.jpg",
      excerpt:
        "Everything parents need to enroll for Term 1, 2027: required documents, friendly learner placement assessments, and our supervised school bus routes across Kitengela.",
      body: [
        "Applications for the 2027 academic year are now open across Reception Class (age 3+), Kindergarten (PP1 & PP2), Primary (Grades 1–6), and Junior Secondary School (Grades 7–9).",
        "To register, parents need a copy of the learner's Birth Certificate, recent passport photos, and previous term report forms (for transferring learners). Guided campus tours run Monday to Friday (8:00 AM – 4:00 PM) and Saturdays (8:00 AM – 12:30 PM).",
        "Our monitored yellow school bus fleet covers Kitengela Town, Milimani Estate, Acacia, Yukos, EPZ, Noonkopir, and Chuna estates with trained bus attendants on every route.",
      ],
      ctaHref: "/admissions",
      ctaLabel: "Apply for 2027 Intake",
    },
    {
      id: "chess-and-cocurriculars",
      category: "Student Achievements",
      date: "November 2026",
      readTime: "3 min read",
      title: "Building Strategic Thinkers: Milimani's National Chess & Sports Program",
      image: "/milimani-photos/national-chess-champions.jpg",
      excerpt:
        "How structured chess training, football, athletics, swimming, and robotics build focus, discipline, and teamwork alongside strong CBC academics.",
      body: [
        "Milimani Kitengela Junior Academy learners proudly compete in regional and national school chess tournaments—including prestigious national meets hosted at Alliance High School—earning trophies, medals, and tactical confidence.",
        "Research consistently shows that scholastic chess strengthens mathematical reasoning, patience, and problem-solving in primary and junior secondary students.",
        "Alongside chess, learners participate in football on our full-size grass pitch, athletics, swimming, scouting, journalism, music, drama, and Scratch coding.",
      ],
      ctaHref: "/sports",
      ctaLabel: "Explore Sports & Chess",
    },
  ];

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Milimani Kitengela Junior Academy News & CBC Parent Guides",
    url: "https://milimaniacademy.sc.ke/news/",
    publisher: {
      "@type": "EducationalOrganization",
      name: "Milimani Kitengela Junior Academy",
      url: "https://milimaniacademy.sc.ke/",
    },
    blogPost: articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      description: a.excerpt,
      image: `https://milimaniacademy.sc.ke${a.image}`,
      url: `https://milimaniacademy.sc.ke/news/#${a.id}`,
      author: {
        "@type": "Organization",
        name: "Milimani Kitengela Junior Academy",
      },
    })),
  };

  return (
    <div className="space-y-16 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* Header */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-brand-red" />
            Parent Resources &amp; Updates
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            News &amp; CBC Parent Guides
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Practical guides on Kenya&apos;s Competency-Based Curriculum (CBC), 2027 admissions, Junior Secondary (JSS), and student life at Milimani Kitengela Junior Academy.
          </p>
        </div>
      </section>

      {/* Articles List */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {articles.map((article) => (
          <article
            key={article.id}
            id={article.id}
            className="bg-white rounded-3xl border-2 border-gray-100 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0"
          >
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
              <Image
                src={article.image}
                alt={`Milimani Kitengela Junior Academy - ${article.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-3 py-1 rounded-full shadow-md">
                  {article.category}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-red" />
                    {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-brand-red" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-brand-charcoal leading-tight">
                  {article.title}
                </h2>

                <div className="space-y-2.5 text-sm text-gray-600 leading-relaxed font-medium">
                  {article.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <Link
                  href={article.ctaHref}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase text-brand-red hover:underline"
                >
                  <span>{article.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

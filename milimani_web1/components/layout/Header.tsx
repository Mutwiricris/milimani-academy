"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  GraduationCap,
  Briefcase,
} from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const navLinks = [
    {
      name: "Discover Milimani",
      href: "#",
      children: [
        { name: "Why Milimani Academy", href: "/choose" },
        { name: "Mission & Vision", href: "/about" },
        { name: "Our Staff & Leadership", href: "/team" },
        { name: "Frequently Asked Questions", href: "/faq" },
        { name: "News & CBC Guides", href: "/news" },
      ],
    },
    {
      name: "Academics",
      href: "#",
      children: [
        { name: "Kindergarten & Reception", href: "/academics/kindergarten" },
        { name: "Primary School (Grade 1 - 6)", href: "/academics/primary" },
        { name: "Junior Secondary (Grade 7 - 9 JSS)", href: "/academics/junior-secondary" },
        { name: "Digital Learning & Computer Hub", href: "/digital-learning" },
      ],
    },
    {
      name: "School Life",
      href: "#",
      children: [
        { name: "Life at Milimani", href: "/life-at-milimani" },
        { name: "Campus Facilities", href: "/facilities" },
        { name: "Sports Spectacular & Athletics", href: "/sports" },
        { name: "Clubs & Co-Curricular", href: "/clubs-and-programs" },
        { name: "Mental Wellbeing & Pastoral Care", href: "/mental-wellbeing" },
      ],
    },
    { name: "Admissions", href: "/admissions" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner Bar */}
      <div className="bg-brand-red text-white py-2 px-4 border-b border-brand-red-dark text-xs sm:text-sm font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="tel:+254112792933"
              className="flex items-center gap-1.5 hover:text-brand-yellow transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-yellow" />
              <span>+254 112 792 933</span>
            </a>
            <a
              href="mailto:milimanijuniorkitengela@gmail.com"
              className="hidden md:flex items-center gap-1.5 hover:text-brand-yellow transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-yellow" />
              <span>milimanijuniorkitengela@gmail.com</span>
            </a>
            <div className="hidden lg:flex items-center gap-1.5 text-white/90">
              <Clock className="w-3.5 h-3.5 text-brand-yellow" />
              <span>Mon - Fri: 8:00 AM - 4:00 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 text-brand-yellow font-semibold bg-black/20 px-2.5 py-0.5 rounded-full border border-brand-yellow/30 text-xs">
              <MapPin className="w-3 h-3" />
              <span>Next to Milimani Area, Kitengela</span>
            </div>
            <Link
              href="/contact#careers"
              className="flex items-center gap-1 hover:text-brand-yellow text-xs underline underline-offset-2"
            >
              <Briefcase className="w-3 h-3 text-brand-yellow" />
              <span>Careers / HR Notice</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all ${
          isScrolled ? "shadow-md py-2.5" : "shadow-sm py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
              <Image
                src="/assets/images/logo3.png"
                alt="Milimani Kitengela Junior Academy Logo"
                width={56}
                height={56}
                className="object-contain group-hover:scale-105 transition-transform"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-brand-red uppercase leading-none">
                MILIMANI
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-brand-charcoal uppercase">
                KITENGELA JUNIOR ACADEMY
              </span>
              <span className="text-[10px] text-brand-muted font-medium italic">
                Endeavour To Excel
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const hasChildren = link.children && link.children.length > 0;
              const isActive =
                pathname === link.href ||
                link.children?.some((child) => pathname === child.href);

              return (
                <div
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() =>
                    hasChildren && setActiveDropdown(link.name)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={hasChildren ? link.children![0].href : link.href}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      isActive
                        ? "text-brand-red bg-brand-red/5"
                        : "text-gray-700 hover:text-brand-red hover:bg-gray-50"
                    }`}
                  >
                    <span>{link.name}</span>
                    {hasChildren && (
                      <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-brand-red transition-transform group-hover:rotate-180" />
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {hasChildren && (
                    <div
                      className={`absolute top-full left-0 w-64 pt-2 transition-all duration-200 ${
                        activeDropdown === link.name
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                        {link.children?.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className={`block px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                              pathname === child.href
                                ? "text-brand-red bg-brand-red/10 font-semibold"
                                : "text-gray-700 hover:text-brand-red hover:bg-brand-cream"
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/admissions"
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-gradient-red rounded-full shadow-pill-red hover:shadow-poster hover:scale-105 transition-all duration-200 overflow-hidden group"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 group-hover:translate-x-full transition-transform duration-500 ease-out -translate-x-full"></span>
              <Sparkles className="w-4 h-4 mr-2 text-brand-yellow animate-pulse" />
              <span>Admissions 2027</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/admissions"
              className="px-3 py-1.5 text-xs font-bold text-white bg-brand-red rounded-full shadow-sm"
            >
              Apply
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-brand-red focus:outline-none rounded-lg border border-gray-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-3 max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-gray-100 pb-2">
                {link.children ? (
                  <div>
                    <span className="block px-3 py-1 text-xs font-bold uppercase text-brand-red tracking-wider">
                      {link.name}
                    </span>
                    <div className="mt-1 pl-3 space-y-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-brand-red rounded-lg"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 text-base font-semibold text-gray-800 hover:text-brand-red"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-2">
              <Link
                href="/admissions"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-center font-bold text-white bg-gradient-red rounded-xl shadow-lg"
              >
                <GraduationCap className="w-5 h-5 text-brand-yellow" />
                <span>Admission in Progress - Enroll Now</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

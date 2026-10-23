"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare, Briefcase, Compass } from "lucide-react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="space-y-16 py-8">
      {/* Banner */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Contact Us
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            We are here to answer your questions and welcome you to our Kitengela campus.
          </p>
        </div>
      </section>

      {/* Main Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-card text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red mx-auto">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-brand-charcoal">
              Phone & Inquiries
            </h3>
            <p className="text-sm text-gray-600">
              Call our office for quick assistance:
            </p>
            <a
              href="tel:+254112792933"
              className="inline-block text-xl font-black text-brand-red hover:underline"
            >
              0112 792 933
            </a>
          </div>

          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-card text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-yellow/30 flex items-center justify-center text-brand-charcoal mx-auto">
              <Mail className="w-6 h-6 text-brand-red" />
            </div>
            <h3 className="text-lg font-extrabold text-brand-charcoal">
              Email Addresses
            </h3>
            <p className="text-xs text-gray-600">Admissions & General:</p>
            <a
              href="mailto:milimanijuniorkitengela@gmail.com"
              className="block text-xs font-bold text-brand-red hover:underline break-all"
            >
              milimanijuniorkitengela@gmail.com
            </a>
            <p className="text-xs text-gray-600 pt-1">HR & Applications:</p>
            <a
              href="mailto:hrmilimanikitengelajracademy@gmail.com"
              className="block text-xs font-bold text-brand-yellow hover:underline break-all"
            >
              hrmilimanikitengelajracademy@gmail.com
            </a>
          </div>

          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-card text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green mx-auto">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-brand-charcoal">
              Campus Location
            </h3>
            <p className="text-sm font-bold text-gray-800">
              Next to Milimani area, Kitengela
            </p>
            <p className="text-xs text-gray-500">
              Open Mon - Fri: 8:00 AM - 4:00 PM
            </p>
          </div>
        </div>
      </section>

      {/* Campus Visit Visual Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border-2 border-gray-100 shadow-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border-4 border-gray-50 shadow-md">
            <Image
              src="/milimani-photos/main-gate.jpg"
              alt="Milimani Kitengela Junior Academy Main Campus Gate & Visitor Entrance in Kitengela, Kajiado County, Kenya"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-brand-red text-white text-xs font-black uppercase px-3 py-1 rounded-full shadow-md">
                Main Campus Gate
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-3.5 py-1 rounded-full">
              Physical Visits Welcome
            </span>
            <h2 className="text-3xl font-black text-brand-charcoal">
              Visit Our Kitengela Campus
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              We warmly welcome prospective parents and guardians to visit Milimani Kitengela Junior Academy. Experience our modern tuition blocks, spacious green playfields, science lab, and meet our teachers. Guided school tours are conducted Monday through Friday from 8:30 AM to 3:30 PM.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-gray-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>Secure On-Site Visitor Parking</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-green" />
                <span>Admissions Office Open Daily</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-4 border-brand-red/20 shadow-poster space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-brand-charcoal">
              Send Us a Message
            </h2>
            <p className="text-sm text-gray-600">
              Have a question about admissions, fees, or campus visits?
            </p>
          </div>

          {submitted ? (
            <div className="bg-brand-green/10 border-2 border-brand-green p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" />
              <h3 className="text-xl font-bold text-brand-green">
                Message Sent Successfully!
              </h3>
              <p className="text-sm text-gray-700">
                Thank you for reaching out. We will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@example.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="e.g. Admission Inquiry for Grade 1"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Your Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-red text-white font-extrabold py-3.5 px-6 rounded-full shadow-pill-red hover:shadow-poster transition-all text-sm flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-brand-yellow" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>
    </div>
  );
}

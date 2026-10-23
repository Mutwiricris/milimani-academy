"use client";

import React, { useState } from "react";
import { PosterAdmissionCard } from "@/components/ui/PosterAdmissionCard";
import { ReceptionIntakeCard } from "@/components/ui/ReceptionIntakeCard";
import { Phone, Mail, FileText, CheckCircle2, Send, Sparkles } from "lucide-react";

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    studentName: "",
    gradeApplying: "Kindergarten",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const steps = [
    {
      step: "01",
      title: "Inquire or Visit Campus",
      desc: "Call 0112 792 933 or visit our Kitengela campus to tour our facilities and meet our admissions staff.",
    },
    {
      step: "02",
      title: "Submit Required Documents",
      desc: "Birth Certificate copy, previous report forms (if applicable), and passport photos.",
    },
    {
      step: "03",
      title: "Learner Assessment",
      desc: "A friendly assessment to determine learning readiness and proper class placement.",
    },
    {
      step: "04",
      title: "Enrollment & Orientation",
      desc: "Complete registration fees, receive book lists/uniform details, and welcome your child to Milimani!",
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Page Title */}
      <section className="bg-gradient-red text-white py-14 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-4 py-1.5 rounded-full">
            Intake 2026
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight">
            Admissions & Enrollment
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Join the Milimani Kitengela Junior Academy family. We welcome applications for Kindergarten, Primary, and JSS.
          </p>
        </div>
      </section>

      {/* Main Admission Banner Poster */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PosterAdmissionCard />
      </section>

      {/* Admission Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-black text-brand-charcoal">
            Simple 4-Step Admission Process
          </h2>
          <p className="text-gray-600 text-sm max-w-xl mx-auto">
            We make enrolling your child straightforward and stress-free.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-white p-6 rounded-3xl border-2 border-gray-100 shadow-card hover:shadow-poster transition-all space-y-3 relative"
            >
              <span className="text-3xl font-black text-brand-red">
                {s.step}
              </span>
              <h3 className="text-lg font-extrabold text-brand-charcoal">
                {s.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Online Application Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-4 border-brand-red/20 shadow-poster space-y-6">
          <div className="text-center space-y-2">
            <span className="bg-brand-yellow text-brand-charcoal text-xs font-black uppercase px-3 py-1 rounded-full">
              Online Registration
            </span>
            <h2 className="text-3xl font-black text-brand-charcoal">
              Submit an Online Admission Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Fill in the form below and our admissions office will contact you promptly.
            </p>
          </div>

          {submitted ? (
            <div className="bg-brand-green/10 border-2 border-brand-green p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto" />
              <h3 className="text-xl font-bold text-brand-green">
                Inquiry Submitted Successfully!
              </h3>
              <p className="text-sm text-gray-700">
                Thank you for considering Milimani Academy. Our admissions representative will call you shortly on the phone number provided.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) =>
                      setFormData({ ...formData, parentName: e.target.value })
                    }
                    placeholder="Full Name"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="07XX XXX XXX"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@example.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Class / Grade Applying For *
                  </label>
                  <select
                    value={formData.gradeApplying}
                    onChange={(e) =>
                      setFormData({ ...formData, gradeApplying: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red font-medium"
                  >
                    <option value="Reception Class (3 yrs+)">Reception Class (3 yrs+)</option>
                    <option value="PP1 / PP2 Kindergarten">PP1 / PP2 Kindergarten</option>
                    <option value="Grade 1 - 3 (Lower Primary)">Grade 1 - 3 (Lower Primary)</option>
                    <option value="Grade 4 - 6 (Upper Primary)">Grade 4 - 6 (Upper Primary)</option>
                    <option value="Grade 7 - 9 (JSS)">Grade 7 - 9 (Junior Secondary JSS)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Additional Notes or Questions
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us any specific requirements or questions..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-red text-white font-extrabold py-3.5 px-6 rounded-full shadow-pill-red hover:shadow-poster transition-all text-sm flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-brand-yellow" />
                <span>Submit Admission Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Reception Intake Poster */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ReceptionIntakeCard />
      </section>
    </div>
  );
}

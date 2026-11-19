import React from "react";
import Link from "next/link";
import HeroSection from "@/components/module/homepage/Hero";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  HeartPulse,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  Users,
  Video,
} from "lucide-react";

export default function HomePage() {
  const specialties = [
    {
      name: "General Medicine",
      description: "Primary care, seasonal fever, diagnostics & adult wellness",
      icon: Stethoscope,
      color: "blue",
      count: "15+ Doctors",
    },
    {
      name: "Cardiology",
      description: "Heart health, hypertension, ECG review & preventive care",
      icon: HeartPulse,
      color: "red",
      count: "8+ Doctors",
    },
    {
      name: "Pediatrics",
      description: "Infant, child health, growth milestones & vaccination",
      icon: Users,
      color: "teal",
      count: "10+ Doctors",
    },
    {
      name: "Neurology",
      description: "Brain, nervous system, migraine & sleep disorder consults",
      icon: Activity,
      color: "indigo",
      count: "6+ Doctors",
    },
    {
      name: "Dermatology",
      description: "Skin wellness, allergies, rash diagnosis & cosmetic advice",
      icon: Sparkles,
      color: "amber",
      count: "7+ Doctors",
    },
    {
      name: "Orthopedics",
      description: "Joint pain, sports injury rehabilitation & bone therapy",
      icon: Award,
      color: "emerald",
      count: "9+ Doctors",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Discover Verified Specialists",
      description:
        "Filter by medical specialty, consultation fees, and experience. Check verified credentials and patient reviews.",
      icon: Stethoscope,
    },
    {
      step: "02",
      title: "Select an Available Slot",
      description:
        "Choose an open slot today or reserve ahead. Real-time availability ensures no overlapping double bookings.",
      icon: CalendarCheck,
    },
    {
      step: "03",
      title: "Instant bKash Checkout",
      description:
        "Pay securely in BDT via tokenized bKash payment gateway. Receive instant SMS & email confirmation receipts.",
      icon: CreditCard,
    },
    {
      step: "04",
      title: "Join Encrypted Video Call",
      description:
        "Enter your private video consultation room directly from your dashboard. Receive a signed digital prescription.",
      icon: Video,
    },
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <HeroSection />

      {/* Specialties Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700 shadow-skeuo-sm">
              <Stethoscope className="size-3.5" />
              <span>Medical Specializations</span>
            </div>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Specialized Care Across All Disciplines
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Access trusted consultation across diverse medical fields from
              certified specialists.
            </p>
          </div>
          <Link href="/doctors">
            <Button variant="outline" size="sm">
              <span>View All Specializations</span>
              <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((spec) => {
            const Icon = spec.icon;
            return (
              <Link
                key={spec.name}
                href={`/doctors?searchTerm=${encodeURIComponent(spec.name)}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-skeuo-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-100 text-blue-600 shadow-skeuo-sm group-hover:scale-110 transition-transform">
                    <Icon className="size-6" />
                  </div>
                  <span className="rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 shadow-skeuo-inset-sm">
                    {spec.count}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {spec.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {spec.description}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                  <span>Browse Specialists</span>
                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-y border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-xs font-semibold text-teal-800 shadow-skeuo-sm">
              <Clock className="size-3.5 text-teal-600" />
              <span>Simple 4-Step Process</span>
            </div>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              How PH HealthCare Works
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Get certified medical attention from the comfort of your home with
              zero hassle.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-skeuo transition-all hover:shadow-skeuo-md"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-200 font-mono">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Clinical Impact Metrics */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/80 p-8 sm:p-12 shadow-skeuo-lg">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-blue-700">
                50+
              </p>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                BMDC Verified Doctors
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-teal-600">
                10,000+
              </p>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Consultations Completed
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-emerald-600">
                99.8%
              </p>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Patient Satisfaction
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-indigo-600">
                100%
              </p>
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                bKash Tokenized Security
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Recruitment CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-700/30 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-8 sm:p-12 text-white shadow-skeuo-lg">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-800/60 px-3.5 py-1 text-xs font-semibold text-blue-200">
                <UserCheck className="size-3.5" />
                <span>Physician Partnership</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Are you a Licensed Medical Practitioner?
              </h2>
              <p className="text-xs sm:text-sm text-blue-200/90 leading-relaxed">
                Join our certified teleconsultation network. Set your own hours,
                manage your patient schedules, and expand your clinical practice
                digitally.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/apply">
                <Button
                  variant="default"
                  size="lg"
                  className="border-teal-400/40 bg-teal-600 text-white hover:bg-teal-500 shadow-skeuo-btn"
                >
                  <Stethoscope className="size-4" />
                  Apply as Doctor
                </Button>
              </Link>
              <Link href="/doctors">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-blue-400/40 bg-blue-950/40 text-white hover:bg-blue-950/60"
                >
                  Find Doctors
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

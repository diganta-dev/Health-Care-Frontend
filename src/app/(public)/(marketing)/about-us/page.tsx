import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Award,
  CheckCircle2,
  Clock,
  HeartPulse,
  Lock,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      title: "Clinical Excellence",
      description:
        "Every physician on our platform undergoes rigorous credential verification with the Bangladesh Medical and Dental Council (BMDC).",
      icon: ShieldCheck,
      color: "blue",
    },
    {
      title: "Patient-Centered Privacy",
      description:
        "All clinical notes, prescriptions, and video consultations are strictly private and accessible only to you and your attending doctor.",
      icon: Lock,
      color: "teal",
    },
    {
      title: "Transparent & Accessible",
      description:
        "Clear upfront consultation fees without hidden hospital charges. Integrated bKash checkout ensures frictionless transactions.",
      icon: Award,
      color: "emerald",
    },
    {
      title: "Continuous Availability",
      description:
        "Flexible morning, afternoon, and evening slots designed to fit into your busy schedule with zero waiting room queues.",
      icon: Clock,
      color: "amber",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 shadow-skeuo-sm">
          <Activity className="size-3.5 text-blue-600" />
          <span>Our Clinical Mission</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Transforming Healthcare Through{" "}
          <span className="bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
            Trust & Technology
          </span>
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          PH HealthCare was founded to bridge the gap between world-class
          medical specialists and patients across Bangladesh. By combining
          verified physicians, scheduled teleconsultation, and secure digital
          records, we provide clinical care that is fast, compassionate, and
          reliable.
        </p>
      </div>

      {/* Hospital Impact Metrics */}
      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 p-8 shadow-skeuo-md">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 text-center">
          <div className="space-y-1 p-4 rounded-2xl border border-slate-200/80 bg-white shadow-skeuo-inset-sm">
            <span className="text-3xl font-black text-blue-700">100%</span>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Verified Specialists
            </p>
          </div>
          <div className="space-y-1 p-4 rounded-2xl border border-slate-200/80 bg-white shadow-skeuo-inset-sm">
            <span className="text-3xl font-black text-teal-600">10,000+</span>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Happy Patients
            </p>
          </div>
          <div className="space-y-1 p-4 rounded-2xl border border-slate-200/80 bg-white shadow-skeuo-inset-sm">
            <span className="text-3xl font-black text-emerald-600">15 min</span>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Average Slot Duration
            </p>
          </div>
          <div className="space-y-1 p-4 rounded-2xl border border-slate-200/80 bg-white shadow-skeuo-inset-sm">
            <span className="text-3xl font-black text-indigo-600">24/7</span>
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Portal Accessibility
            </p>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Our Core Principles
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            How we protect patient trust and maintain unmatched clinical
            standards.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo transition-all hover:shadow-skeuo-md"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary mb-4">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{v.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clinical Verification Standards */}
      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-white p-8 sm:p-10 shadow-skeuo-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-xs font-semibold text-teal-800 shadow-skeuo-sm">
              <ShieldCheck className="size-3.5 text-teal-600" />
              <span>Rigorous Medical Vetting</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight text-slate-900">
              Only Certified Physicians Practice Here
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Before any physician can accept appointments, their BMDC license,
              medical degrees, residency records, and clinical experience are
              manually vetted by our clinical administration board.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>Verification of BMDC Registration Number & Validity</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>
                  Authentic MBBS / FCPS / MD qualification cross-checks
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>
                  Transparent consultation fees and verified slot scheduling
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo-inset-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900">
              Need Clinical Support?
            </h4>
            <p className="text-xs text-slate-500">
              Our clinical care concierge is available 7 days a week to help
              with appointment bookings, billing inquiries, or technical
              assistance.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-skeuo-sm">
                <Phone className="size-4 text-blue-600" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">
                    Emergency Desk
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    +880 1800 123 456
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="text-center rounded-3xl border border-blue-700/30 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-8 sm:p-12 text-white shadow-skeuo-lg">
        <h2 className="text-2xl sm:text-3xl font-black">
          Ready to Consult a Specialist?
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-blue-200 max-w-lg mx-auto">
          Explore our directory of verified physicians and book an appointment
          in under 2 minutes.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/doctors">
            <Button
              variant="default"
              size="lg"
              className="border-teal-400/40 bg-teal-600 hover:bg-teal-500 text-white shadow-skeuo-btn"
            >
              Browse Doctors
            </Button>
          </Link>
          <Link href="/register">
            <Button
              variant="outline"
              size="lg"
              className="border-blue-400/40 bg-blue-950/40 text-white hover:bg-blue-950/60"
            >
              Create Patient Account
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

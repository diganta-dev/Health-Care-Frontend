"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  HeartPulse,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(
        `/doctors?searchTerm=${encodeURIComponent(searchTerm.trim())}`,
      );
    } else {
      router.push("/doctors");
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/60 py-12 md:py-20">
      {/* Decorative subtle medical ambient pattern */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-60" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Heading, Search & Value Prop */}
          <div className="lg:col-span-7 space-y-6">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-gradient-to-r from-teal-50 to-emerald-50 px-3.5 py-1 text-xs font-semibold text-teal-800 shadow-skeuo-sm">
              <ShieldCheck className="size-3.5 text-teal-600" />
              <span>Certified Healthcare & Teleconsultation</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Professional Care,{" "}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-teal-600 bg-clip-text text-transparent">
                Every Minute.
              </span>
            </h1>

            {/* Description */}
            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Connect instantly with top certified physicians, schedule verified
              appointments, and access clinical video consultations with secure
              tokenized payments.
            </p>

            {/* Skeuomorphic Search Card */}
            <form
              onSubmit={handleSearch}
              className="flex max-w-xl items-center rounded-2xl border border-slate-300/80 bg-white p-2 shadow-skeuo-md"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Search className="size-4.5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search doctor name, specialty, or condition..."
                  className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                />
              </div>
              <Button
                type="submit"
                variant="default"
                size="default"
                className="shrink-0"
              >
                <span>Find Doctors</span>
                <ArrowRight className="size-3.5" />
              </Button>
            </form>

            {/* Trust highlights */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>100% BMDC Verified Doctors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>Instant bKash Checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>Private Video Sessions</span>
              </div>
            </div>
          </div>

          {/* Right Column: Physical Skeuomorphic Telehealth Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white via-white to-slate-50/90 p-6 shadow-skeuo-lg">
              {/* Top Card Badge */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-50 to-blue-100/70 text-blue-700 shadow-skeuo-sm">
                    <Stethoscope className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Virtual Clinic
                    </h3>
                    <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                      <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                      Live Doctors Ready
                    </p>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600 shadow-skeuo-inset-sm">
                  Active
                </div>
              </div>

              {/* Sample Physician Feature */}
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white p-4 shadow-skeuo-inset-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-sm font-black text-white shadow-skeuo-btn-primary">
                      DR
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        Consult Top Specialists
                      </h4>
                      <p className="text-xs text-slate-500">
                        Cardiology, Pediatrics & Medicine
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-600 border-t border-slate-200/60 pt-2.5">
                    <span>Average consultation</span>
                    <span className="font-bold text-slate-900">
                      ৳500 – ৳1500
                    </span>
                  </div>
                </div>

                {/* Instant Action Rows */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <Link
                    href="/doctors"
                    className="group block rounded-2xl border border-slate-200/90 bg-white p-3 shadow-skeuo-sm hover:border-blue-300 hover:shadow-skeuo transition-all"
                  >
                    <CalendarCheck className="size-5 text-blue-600 mb-1" />
                    <span className="block text-xs font-bold text-slate-900">
                      Book Visit
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Pick doctor slot
                    </span>
                  </Link>
                  <Link
                    href="/dashboard/my-appointments"
                    className="group block rounded-2xl border border-slate-200/90 bg-white p-3 shadow-skeuo-sm hover:border-teal-300 hover:shadow-skeuo transition-all"
                  >
                    <Clock className="size-5 text-teal-600 mb-1" />
                    <span className="block text-xs font-bold text-slate-900">
                      My Consults
                    </span>
                    <span className="text-[10px] text-slate-500">
                      View & Join
                    </span>
                  </Link>
                </div>

                {/* Bottom Call to Action */}
                <Link href="/doctors" className="block">
                  <Button variant="default" className="w-full">
                    <Activity className="size-4" />
                    Explore Available Physicians
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

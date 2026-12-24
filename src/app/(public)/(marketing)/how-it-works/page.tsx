import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  FileText,
  FileUp,
  Search,
  ShieldCheck,
  UserPlus,
  Video,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works — PH HealthCare",
  description:
    "Step-by-step guide to creating a patient account, booking a specialist, paying via bKash, joining video consultations, and downloading digital prescriptions.",
};

const PATIENT_STEPS = [
  {
    number: "01",
    title: "Create & Verify Your Account",
    description:
      "Register with your email or continue with Google in seconds. Credential registrations are protected by a 6-digit email OTP verification code.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Search Verified Specialists",
    description:
      "Filter BMDC-verified doctors by department, specialty, qualifications, experience, or consultation fee and inspect their full clinical profiles.",
    icon: Search,
  },
  {
    number: "03",
    title: "Reserve an Available Slot",
    description:
      "Pick an open time slot today on the doctor's profile page. Slots update safely so double bookings never happen.",
    icon: CalendarCheck,
  },
  {
    number: "04",
    title: "Pay Securely With bKash",
    description:
      "Complete payment in Bangladeshi Taka (BDT) via bKash Tokenized Checkout. You immediately get your serial number, joining time, and PDF invoice.",
    icon: CreditCard,
  },
  {
    number: "05",
    title: "Upload Reports & Join Video Call",
    description:
      "Attach lab reports or previous prescriptions from My Appointments, then join the secure meeting link when your session begins.",
    icon: Video,
  },
  {
    number: "06",
    title: "Receive Digital Prescription PDF",
    description:
      "Once the doctor completes your consultation, your structured PDF prescription is emailed to you and saved in your portal.",
    icon: FileText,
  },
];

const DOCTOR_STEPS = [
  "Submit your personal info, BMDC license number, qualifications, CV/Resume, and supporting certificates via the Apply page.",
  "Verify your email address using the 6-digit OTP sent to your inbox.",
  "Wait for clinical board review — once approved, login credentials are emailed directly to you.",
  "Set up consultation schedules, publish slots, review uploaded patient reports, conduct sessions, and issue PDF prescriptions.",
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 shadow-skeuo-sm">
          <CalendarCheck className="size-3.5 text-blue-600" />
          <span>Step-by-Step Guide</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          How{" "}
          <span className="bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
            PH HealthCare
          </span>{" "}
          Works
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Booking a certified medical consultation online takes under two
          minutes. Here is the complete flow for both patients and physicians.
        </p>
      </div>

      {/* Patient Steps */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <h2 className="text-2xl font-black text-slate-900">For Patients</h2>
          <Link href="/register">
            <Button size="sm">Create Patient Account</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PATIENT_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-2xl font-black text-slate-200">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Refund & Records Callout */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-b from-emerald-50/60 to-white p-6 shadow-skeuo space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <ShieldCheck className="size-5 text-emerald-600" />
            <span>Cancellation & Refund Policy</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-700">
            Paid and confirmed appointments cancelled at least 1 hour before the
            scheduled start time are eligible for an automatic bKash refund with
            a downloadable refund receipt PDF.
          </p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-50/60 to-white p-6 shadow-skeuo space-y-2.5">
          <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
            <FileUp className="size-5 text-blue-600" />
            <span>Medical Reports & Privacy</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-700">
            Uploaded medical records (PDF, JPG, PNG, WEBP up to 10 MB) and
            meeting links are protected by strict role-based authorization so
            only you and your attending doctor can access them.
          </p>
        </div>
      </section>

      {/* Doctor Onboarding */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-skeuo-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              For Licensed Physicians
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Join the PH HealthCare clinical network in 4 simple steps.
            </p>
          </div>
          <Link href="/apply">
            <Button variant="secondary" size="sm">
              Apply as Doctor
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {DOCTOR_STEPS.map((line) => (
            <li
              key={line}
              className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700"
            >
              <CheckCircle2 className="size-4 text-teal-600 shrink-0 mt-0.5" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  FileText,
  FileUp,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Medical Services — PH HealthCare",
  description:
    "Explore our verified telehealth services, specialist video consultations, digital PDF prescriptions, medical record sharing, and transparent bKash billing.",
};

const CORE_SERVICES = [
  {
    title: "Specialist Video Consultations",
    description:
      "Connect face-to-face with BMDC-verified physicians through scheduled private video sessions without waiting-room queues.",
    icon: Video,
    badge: "Telehealth",
    highlights: [
      "Same-day slot reservations",
      "Structured 20-minute slot queue",
      "Serial number & joining time notice",
    ],
  },
  {
    title: "Digital PDF Prescriptions",
    description:
      "Receive a structured digital prescription containing clinical findings, medicine dosages, duration, and instructions immediately after completion.",
    icon: FileText,
    badge: "Post-Visit",
    highlights: [
      "Instant PDF email delivery",
      "Always accessible in Patient Portal",
      "Signed with doctor credentials",
    ],
  },
  {
    title: "Medical Record Sharing",
    description:
      "Upload lab reports, imaging summaries, and prior prescriptions directly to your appointment so your doctor reviews them beforehand.",
    icon: FileUp,
    badge: "Secure Upload",
    highlights: [
      "PDF, JPG, PNG & WEBP support",
      "Up to 10 MB per document",
      "Private to patient and attending doctor",
    ],
  },
  {
    title: "Preventive Health Guidance",
    description:
      "Stay ahead of chronic risks with routine physician reviews for blood pressure, diabetes monitoring, nutrition, and lifestyle planning.",
    icon: HeartPulse,
    badge: "Wellness",
    highlights: [
      "Chronic care follow-up planning",
      "Medication review sessions",
      "Early symptom triage guidance",
    ],
  },
  {
    title: "Verified Specialist Referrals",
    description:
      "Start with general medicine and seamlessly book targeted follow-ups across Cardiology, Neurology, Pediatrics, Dermatology, and Orthopedics.",
    icon: Stethoscope,
    badge: "Multi-Specialty",
    highlights: [
      "100% BMDC-vetted doctors",
      "Clear experience & qualification profiles",
      "Transparent upfront consultation fees",
    ],
  },
  {
    title: "Tokenized bKash Billing & Receipts",
    description:
      "Complete appointment payments seamlessly in BDT with downloadable PDF invoices, automated confirmations, and eligible cancellation refunds.",
    icon: CreditCard,
    badge: "Billing",
    highlights: [
      "Instant invoice PDF download",
      "Refund eligible up to 1 hr before slot",
      "Clear payment history dashboard",
    ],
  },
];

const CARE_STEPS = [
  {
    step: "01",
    title: "Choose Service & Specialist",
    text: "Browse verified doctors by department, qualifications, experience, and fee.",
  },
  {
    step: "02",
    title: "Pick Today's Available Slot",
    text: "View live open consultation slots and reserve a time window that fits your day.",
  },
  {
    step: "03",
    title: "Confirm via bKash & Upload Reports",
    text: "Pay securely in BDT, download your PDF invoice, and attach relevant test reports.",
  },
  {
    step: "04",
    title: "Consult & Receive Digital Rx",
    text: "Join your private video call and receive your downloadable PDF prescription.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 shadow-skeuo-sm">
          <Sparkles className="size-3.5 text-blue-600" />
          <span>Clinical Telehealth Services</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Comprehensive Care,{" "}
          <span className="bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
            Built Around You
          </span>
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          From same-day specialist consultations to medical report uploads and
          downloadable prescriptions, every clinical workflow lives in one
          trusted portal.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/doctors">
            <Button size="lg">
              <CalendarCheck className="size-4" />
              Book a Consultation
            </Button>
          </Link>
          <Link href="/how-it-works">
            <Button variant="outline" size="lg">
              See How It Works
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Services Grid */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CORE_SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-skeuo-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary">
                    <Icon className="size-5.5" />
                  </div>
                  <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700 shadow-skeuo-inset-sm">
                    {service.badge}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {service.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
                <ul className="space-y-2 border-t border-slate-200/70 pt-4 text-xs text-slate-700">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </section>

      {/* Process Summary */}
      <section className="rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-white p-8 sm:p-10 shadow-skeuo-md space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-xs font-semibold text-teal-800 shadow-skeuo-sm">
              <Activity className="size-3.5 text-teal-600" />
              <span>End-to-End Care Flow</span>
            </div>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900">
              How Every Visit Works
            </h2>
          </div>
          <Link
            href="/how-it-works"
            className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
          >
            Read Detailed Guide
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARE_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-skeuo-sm space-y-2"
            >
              <span className="font-mono text-xl font-black text-blue-600">
                {item.step}
              </span>
              <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Standards Notice */}
      <section className="rounded-3xl border border-blue-700/30 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-8 sm:p-12 text-white shadow-skeuo-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-800/60 px-3 py-0.5 text-xs font-semibold text-blue-200">
            <ShieldCheck className="size-3.5 text-teal-400" />
            <span>Transparent Healthcare</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Ready to Speak With a Certified Doctor?
          </h2>
          <p className="text-xs sm:text-sm text-blue-200/90">
            Fees are displayed upfront before payment. Browse available
            specialists or reach out to our support team for guidance.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link href="/doctors">
            <Button
              size="lg"
              className="border-teal-400/40 bg-teal-600 hover:bg-teal-500 text-white"
            >
              Find Specialists
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="outline"
              size="lg"
              className="border-blue-400/40 bg-blue-950/40 text-white hover:bg-blue-950/60"
            >
              Contact Support
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

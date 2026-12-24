import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  Eye,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Wind,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Medical Departments — PH HealthCare",
  description:
    "Browse specialized clinical departments including Cardiology, Neurology, Pediatrics, Dermatology, Orthopedics, General Medicine, and more.",
};

const DEPARTMENTS = [
  {
    name: "General Medicine",
    query: "General Medicine",
    icon: Stethoscope,
    summary:
      "First-line diagnosis and adult primary care for everyday illnesses, fever, infections, and preventive health reviews.",
    conditions: ["Seasonal Fever", "Hypertension", "Diabetes Follow-up"],
  },
  {
    name: "Cardiology",
    query: "Cardiology",
    icon: HeartPulse,
    summary:
      "Heart and vascular consultations including ECG report evaluation, chest discomfort screening, and preventive cardiac plans.",
    conditions: ["Blood Pressure", "Cholesterol", "Arrhythmia Review"],
  },
  {
    name: "Neurology",
    query: "Neurology",
    icon: Brain,
    summary:
      "Specialized guidance for headaches, migraines, numbness, sleep disorders, epilepsy follow-up, and nerve conditions.",
    conditions: ["Migraine", "Vertigo", "Sleep Issues"],
  },
  {
    name: "Pediatrics",
    query: "Pediatrics",
    icon: Baby,
    summary:
      "Compassionate infant, child, and adolescent care covering nutrition, growth tracking, vaccination schedules, and common fevers.",
    conditions: ["Child Fever", "Growth Check", "Allergies"],
  },
  {
    name: "Dermatology",
    query: "Dermatology",
    icon: Sparkles,
    summary:
      "Clinical evaluations for skin rashes, acne, eczema, hair loss, fungal infections, and chronic dermatological care.",
    conditions: ["Acne & Rashes", "Eczema", "Scalp Care"],
  },
  {
    name: "Orthopedics",
    query: "Orthopedics",
    icon: Bone,
    summary:
      "Assessment and recovery plans for joint discomfort, back pain, sports injuries, arthritis, and mobility rehabilitation.",
    conditions: ["Back Pain", "Knee Injury", "Arthritis"],
  },
  {
    name: "Women's Health & Gynecology",
    query: "Gynecology",
    icon: Users,
    summary:
      "Private consultations covering reproductive wellness, prenatal guidance, hormonal balance, and routine screenings.",
    conditions: ["Prenatal Advice", "Hormonal Care", "Wellness Check"],
  },
  {
    name: "ENT & Respiratory",
    query: "ENT",
    icon: Wind,
    summary:
      "Diagnosis and management for ear, nose, throat, sinus concerns, asthma follow-ups, and persistent coughs.",
    conditions: ["Sinusitis", "Asthma Review", "Sore Throat"],
  },
  {
    name: "Ophthalmology",
    query: "Ophthalmology",
    icon: Eye,
    summary:
      "Eye strain counseling, redness assessment, allergy treatment, and prescription guidance for vision care.",
    conditions: ["Dry Eyes", "Eye Allergy", "Screen Fatigue"],
  },
  {
    name: "Mental Health & Psychiatry",
    query: "Psychiatry",
    icon: Activity,
    summary:
      "Confidential telehealth sessions for stress management, anxiety support, mood disorders, and sleep hygiene.",
    conditions: ["Anxiety Support", "Stress Relief", "Mood Care"],
  },
];

export default function DepartmentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800 shadow-skeuo-sm">
          <Stethoscope className="size-3.5 text-teal-600" />
          <span>Clinical Departments</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Specialized Departments,{" "}
          <span className="bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
            One Network
          </span>
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Select a department below to discover BMDC-verified doctors practicing
          in that specialty and review available consultation slots.
        </p>
      </div>

      {/* Department Grid */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DEPARTMENTS.map((dept) => {
          const Icon = dept.icon;
          return (
            <div
              key={dept.name}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-skeuo-md"
            >
              <div className="space-y-4">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-50 to-blue-100/70 text-blue-700 shadow-skeuo-sm group-hover:scale-105 transition-transform">
                  <Icon className="size-6" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {dept.name}
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {dept.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {dept.conditions.map((condition) => (
                    <span
                      key={condition}
                      className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 shadow-skeuo-inset-sm"
                    >
                      {condition}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/70">
                <Link
                  href={`/doctors?searchTerm=${encodeURIComponent(dept.query)}`}
                  className="inline-flex w-full items-center justify-between text-xs font-bold text-blue-700 hover:text-blue-800"
                >
                  <span>Browse {dept.query} Specialists</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      {/* CTA Box */}
      <section className="rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 p-8 sm:p-10 shadow-skeuo-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="size-4 text-emerald-600" />
            <span>Not sure which department fits your symptoms?</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Start With General Medicine or Contact Our Care Desk
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            A general physician can evaluate your concerns first and guide you
            toward the right specialist department.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link href="/doctors">
            <Button>View All Doctors</Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline">Ask Support</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

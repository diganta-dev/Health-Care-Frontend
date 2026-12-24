import ContactForm from "@/components/form/contact-form";
import { AlertTriangle, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Support — PH HealthCare",
  description:
    "Reach PH HealthCare clinical support for appointment help, bKash billing inquiries, doctor onboarding, and office hours.",
};

const CONTACT_CARDS = [
  {
    title: "Support Helpline",
    value: "+880 1800 123 456",
    note: "7 days a week for booking & billing help",
    icon: Phone,
  },
  {
    title: "Email Support",
    value: "care@ph-healthcare.com",
    note: "Typical response within 24 hours",
    icon: Mail,
  },
  {
    title: "Clinical Hub",
    value: "Dhaka, Bangladesh",
    note: "Digital telehealth operations center",
    icon: MapPin,
  },
  {
    title: "Operating Hours",
    value: "8:00 AM – 10:00 PM (BST)",
    note: "Portal accessible 24/7 online",
    icon: Clock,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800 shadow-skeuo-sm">
          <Phone className="size-3.5 text-teal-600" />
          <span>Clinical Care Concierge</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Contact{" "}
          <span className="bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
            Support
          </span>
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Need assistance finding a specialist, confirming a bKash payment, or
          submitting a doctor application? Our team is here to help.
        </p>
      </div>

      {/* Emergency Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 to-amber-100/70 p-4 text-xs text-amber-900 shadow-skeuo-sm">
        <AlertTriangle className="size-5 text-amber-600 shrink-0" />
        <p>
          <strong>Medical Emergency?</strong> PH HealthCare provides scheduled
          teleconsultations and is not an emergency room. For urgent or
          life-threatening emergencies, call <strong>999</strong> or visit the
          nearest hospital immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Contact Details */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-5 shadow-skeuo"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary">
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {card.title}
                  </p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    {card.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{card.note}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-skeuo-md space-y-5">
          <div>
            <h2 className="text-xl font-black text-slate-900">
              Send Us a Message
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Questions regarding bookings, refunds, technical issues, or doctor
              onboarding.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

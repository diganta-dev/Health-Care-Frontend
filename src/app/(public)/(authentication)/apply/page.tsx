import DoctorApplyForm from "@/components/form/apply-doctor-form";
import { Activity, ShieldCheck, Stethoscope } from "lucide-react";
import Link from "next/link";

export default function ApplyPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-12 bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Left Application Form Area */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-8 xl:col-span-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary">
              <Activity className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-black text-slate-900 group-hover:text-blue-700 transition-colors">
                PH HealthCare
              </span>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                Physician Credentials Board
              </span>
            </div>
          </Link>
        </div>

        <div className="py-8">
          <div className="w-full max-w-3xl mx-auto">
            <DoctorApplyForm />
          </div>
        </div>

        <div className="text-center text-xs text-slate-500">
          All credential submissions are verified against the Bangladesh Medical
          and Dental Council (BMDC) register.
        </div>
      </div>

      {/* Right Visual Clinical Showcase */}
      <div className="relative hidden lg:flex lg:col-span-4 xl:col-span-4 flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-teal-950 p-10 text-white">
        <div className="relative z-10 flex justify-end">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-900/60 px-3.5 py-1 text-xs font-semibold text-teal-200">
            <ShieldCheck className="size-3.5 text-teal-400" />
            Certified Medical Practice
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500/20 px-2.5 py-1 text-xs font-semibold text-teal-300 border border-teal-500/30">
              <Stethoscope className="size-3.5" />
              Physician Network
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white leading-snug">
              Expand Your Clinical Practice Digitally
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Connect with patients nationwide, establish flexible consultation
              hours, and manage digital prescriptions effortlessly.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md space-y-2.5 text-xs text-slate-300">
            <p className="font-semibold text-white">What happens next?</p>
            <p>&bull; 1. Submit your BMDC license & CV.</p>
            <p>&bull; 2. Verify your email with an instant OTP code.</p>
            <p>&bull; 3. Medical board review within 24-48 hours.</p>
            <p>&bull; 4. Set schedules and accept patient bookings.</p>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400">
          &copy; {new Date().getFullYear()} PH HealthCare Management System.
        </div>
      </div>
    </div>
  );
}

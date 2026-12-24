import LoginForm from "@/components/form/login-form";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-12 bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Left Form Area */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 xl:col-span-5">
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
                Clinical Telehealth
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center justify-center py-8">
          <div className="w-full max-w-md">
            <Suspense fallback={<Skeleton className="h-[460px] w-full rounded-2xl" />}>
              <LoginForm />
            </Suspense>
          </div>
        </div>

        <div className="text-center text-xs text-slate-500">
          Secure encrypted authentication with tokenized session control.
        </div>
      </div>

      {/* Right Visual Clinical Showcase */}
      <div className="relative hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 p-12 text-white">
        <div className="relative z-10 flex justify-end">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-900/60 px-4 py-1.5 text-xs font-semibold text-blue-200">
            <ShieldCheck className="size-4 text-teal-400" />
            BMDC Certified Physician Network
          </div>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
              Instant Consultations, Verified Specialists.
            </h2>
            <p className="text-sm text-blue-200/90 leading-relaxed">
              Log into your portal to review scheduled appointments, access
              digital prescriptions, and connect via secure video consultations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
              <p className="text-2xl font-black text-white">100%</p>
              <p className="text-xs text-blue-200">Verified Physicians</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
              <p className="text-2xl font-black text-teal-400">bKash</p>
              <p className="text-xs text-blue-200">Integrated Checkout</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-blue-300/80">
          &copy; {new Date().getFullYear()} PH HealthCare Management System.
        </div>
      </div>
    </div>
  );
}

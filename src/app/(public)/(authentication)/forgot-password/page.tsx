import ForgotPasswordForm from "@/components/form/forgot-password-form";
import { Activity, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-12 bg-gradient-to-b from-slate-50 to-slate-100">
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
                Account Recovery
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center justify-center py-8">
          <div className="w-full max-w-md">
            <ForgotPasswordForm />
          </div>
        </div>

        <div className="text-center text-xs text-slate-500">
          OTP verification codes expire after 5 minutes for your security.
        </div>
      </div>

      <div className="relative hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 p-12 text-white">
        <div className="flex justify-end">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-900/60 px-4 py-1.5 text-xs font-semibold text-blue-200">
            <ShieldCheck className="size-4 text-teal-400" />
            Protected Account Recovery
          </div>
        </div>
        <div className="max-w-lg space-y-3">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Regain Secure Access to Your Portal.
          </h2>
          <p className="text-sm text-blue-200/90 leading-relaxed">
            Verify your identity with a one-time code sent to your email and set
            a strong new password.
          </p>
        </div>
        <div className="text-xs text-blue-300/80">
          &copy; {new Date().getFullYear()} PH HealthCare Management System.
        </div>
      </div>
    </div>
  );
}

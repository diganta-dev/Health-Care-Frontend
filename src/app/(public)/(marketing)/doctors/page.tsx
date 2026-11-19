import PublicDoctorList from "@/components/module/doctors/doctor-list";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldCheck, Stethoscope } from "lucide-react";

export default function DoctorsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800 shadow-skeuo-sm mb-1.5">
            <Stethoscope className="size-3 text-teal-600" />
            <span>Physician Directory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Our Certified Medical Specialists
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Browse BMDC-verified doctors, check real-time availability, and
            reserve your consultation.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl shadow-skeuo-sm">
          <ShieldCheck className="size-4 text-emerald-600" />
          <span>100% BMDC Verified</span>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-64 w-full rounded-2xl" />
            ))}
          </div>
        }
      >
        <PublicDoctorList />
      </Suspense>
    </section>
  );
}

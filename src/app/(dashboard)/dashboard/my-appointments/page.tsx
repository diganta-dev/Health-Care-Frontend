import AppointmentList from "@/components/module/my-appointments/page";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, ShieldCheck } from "lucide-react";

export default function MyAppointmentsPage() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 shadow-skeuo-sm mb-1.5">
            <Clock className="size-3" />
            <span>Consultation Registry</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            My Appointments & Consultations
          </h1>
          <p className="text-xs text-slate-500">
            Track confirmed appointments, complete pending bKash payments, and
            join live video calls.
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 w-full rounded-2xl" />
            ))}
          </div>
        }
      >
        <AppointmentList />
      </Suspense>
    </div>
  );
}

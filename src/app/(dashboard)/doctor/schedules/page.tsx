import ScheduleList from "@/components/module/doctor-schedule/schedule-list";
import { Calendar, Plus } from "lucide-react";

export default function DoctorSchedulesPage() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 shadow-skeuo-sm mb-1.5">
            <Calendar className="size-3" />
            <span>Clinical Schedule Management</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            My Availability & Schedules
          </h1>
          <p className="text-xs text-slate-500">
            Define consultation time windows, publish them for patient booking,
            or manage active slots.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo">
        <ScheduleList />
      </div>
    </section>
  );
}

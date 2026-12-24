import ScheduleList from "@/components/module/doctor-schedule/schedule-list";
import { Calendar } from "lucide-react";

export default function AdminSchedulesPage() {
  return (
    <section className="space-y-6">
      <div className="border-b border-slate-200/80 pb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 shadow-skeuo-sm mb-1.5">
          <Calendar className="size-3" />
          <span>Schedule Administration</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          All Doctor Schedules
        </h1>
        <p className="text-xs text-slate-500">
          Create, edit, publish, or remove consultation schedules on behalf of
          approved doctors.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo">
        <ScheduleList isAdmin={true} />
      </div>
    </section>
  );
}

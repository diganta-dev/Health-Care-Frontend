"use client";

import React from "react";
import Link from "next/link";
import {
  useDoctorAnalytics,
  useGetDoctorAppointments,
  useMe,
  useUpdateAppointmentStatus,
} from "@/hooks";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { toast } from "@/components/ui/toast";
import { format } from "date-fns";
import {
  Activity,
  ArrowRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  Plus,
  Radio,
  ShieldCheck,
  Stethoscope,
  Users,
  Video,
  Wallet,
  XCircle,
} from "lucide-react";

export default function DoctorOverviewPage() {
  const { data: meData } = useMe();
  const { data: analyticsData, isLoading: analyticsLoading } =
    useDoctorAnalytics();
  const { data: appointmentsData, isLoading: appointmentsLoading } =
    useGetDoctorAppointments({ limit: 5 });

  const { mutate: updateStatus, isPending: updatingStatus } =
    useUpdateAppointmentStatus();

  const doctorName = meData?.data?.name || "Doctor";
  const analytics = analyticsData?.data;
  const recentConsultations = appointmentsData?.data?.appointments || [];

  const handleUpdateStatus = (
    appointmentId: string,
    newStatus: "ONGOING" | "COMPLETED",
  ) => {
    updateStatus(
      { appointmentId, status: newStatus },
      {
        onSuccess: () => {
          toast.add({
            title: "Status Updated",
            description: `Appointment marked as ${newStatus.toLowerCase()}.`,
            type: "success",
          });
        },
        onError: (err: any) => {
          toast.add({
            title: "Update Failed",
            description: err?.message || "Could not update appointment status.",
            type: "error",
          });
        },
      },
    );
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-r from-teal-950 via-teal-900 to-slate-900 p-6 sm:p-8 text-white shadow-skeuo-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-900/60 px-3 py-0.5 text-xs font-semibold text-teal-200">
              <Stethoscope className="size-3.5 text-teal-400" />
              <span>Physician Clinical Workspace</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Dr. {doctorName}
            </h1>
            <p className="text-xs sm:text-sm text-teal-200/90 max-w-xl">
              Manage patient consultation schedules, review upcoming clinical
              sessions, and track professional earnings.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link href="/doctor/schedules">
              <Button
                variant="default"
                size="sm"
                className="border-teal-400/30 bg-teal-600 hover:bg-teal-500 text-white shadow-skeuo-btn"
              >
                <Plus className="size-4" />
                Manage Schedules
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Analytics KPI Row */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Clinical Metrics & Earnings
        </h2>

        {analyticsLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Doctor Earnings"
              value={`৳${analytics?.totalDoctorEarnings ?? 0}`}
              subtitle={`৳${analytics?.totalDoctorRefunded ?? 0} refunded`}
              icon={Wallet}
              variant="teal"
            />
            <StatsCard
              title="Active Schedules"
              value={`${analytics?.publishedSchedules ?? 0} / ${analytics?.totalSchedules ?? 0}`}
              subtitle="Published time windows"
              icon={Calendar}
              variant="blue"
            />
            <StatsCard
              title="Upcoming Visits"
              value={analytics?.upcomingAppointments ?? 0}
              subtitle="Confirmed patients in queue"
              icon={CalendarCheck}
              variant="emerald"
            />
            <StatsCard
              title="Completed Visits"
              value={analytics?.completedAppointments ?? 0}
              subtitle={`${analytics?.ongoingAppointments ?? 0} currently ongoing`}
              icon={CheckCircle2}
              variant="purple"
            />
          </div>
        )}
      </div>

      {/* Consultations Queue & Quick Tools */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Patient Consultations (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Users className="size-4.5 text-teal-600" />
              <span>Upcoming Patient Consultations</span>
            </h2>
            <Link
              href="/doctor/schedules"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
            >
              <span>View All Schedules</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>

          {appointmentsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-2xl" />
              ))}
            </div>
          ) : recentConsultations.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title="No Patient Consultations Scheduled"
              description="You have no patient bookings in queue. Make sure your consultation schedules are set to 'Published' status."
              actionLabel="Create & Publish Schedule"
              onAction={() => (window.location.href = "/doctor/schedules")}
            />
          ) : (
            <div className="space-y-3">
              {recentConsultations.map((apt) => {
                const isConfirmed = apt.status === "CONFIRMED";
                const isOngoing = apt.status === "ONGOING";
                const isCompleted = apt.status === "COMPLETED";

                return (
                  <div
                    key={apt.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-4 shadow-skeuo transition-all hover:shadow-skeuo-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-teal-600 to-teal-700 text-white shadow-skeuo-btn">
                        <Users className="size-5" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900">
                            Patient: {apt.patient?.name || "Patient User"}
                          </h4>
                          {isConfirmed && (
                            <Badge variant="success">Confirmed</Badge>
                          )}
                          {isOngoing && (
                            <Badge variant="default" className="animate-pulse">
                              Consultation in Progress
                            </Badge>
                          )}
                          {isCompleted && (
                            <Badge variant="outline">Completed</Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          {apt.schedule?.startDateTime
                            ? format(
                                new Date(apt.schedule.startDateTime),
                                "MMM d, yyyy • h:mm a",
                              )
                            : "Scheduled window"}
                        </p>
                      </div>
                    </div>

                    {/* Status updater actions */}
                    <div className="flex items-center gap-2 shrink-0">
                      {isConfirmed && (
                        <Button
                          variant="secondary"
                          size="xs"
                          disabled={updatingStatus}
                          onClick={() => handleUpdateStatus(apt.id, "ONGOING")}
                        >
                          <Radio className="size-3" />
                          Start Session
                        </Button>
                      )}

                      {isOngoing && (
                        <Button
                          variant="default"
                          size="xs"
                          disabled={updatingStatus}
                          onClick={() =>
                            handleUpdateStatus(apt.id, "COMPLETED")
                          }
                        >
                          <CheckCircle2 className="size-3" />
                          Mark Completed
                        </Button>
                      )}

                      {apt.schedule?.meetingLink && (
                        <a
                          href={apt.schedule.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="xs">
                            <Video className="size-3" />
                            Join Video
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Doctor Quick Tools (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Activity className="size-4.5 text-blue-600" />
            <span>Physician Toolkit</span>
          </h2>

          <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-5 shadow-skeuo space-y-4">
            <Link
              href="/doctor/schedules"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white shadow-skeuo-sm hover:border-teal-300 hover:shadow-skeuo transition-all group"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600 border border-teal-200 shadow-skeuo-inset-sm group-hover:scale-105 transition-transform">
                <Calendar className="size-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-slate-900">
                  Manage Availability
                </h4>
                <p className="text-[11px] text-slate-500">
                  Create & publish consultation slots
                </p>
              </div>
              <ArrowRight className="size-3.5 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" />
            </Link>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 shadow-skeuo-inset-sm text-xs text-slate-600 space-y-1.5">
              <span className="font-bold text-slate-900 block">
                Physician Guidelines:
              </span>
              <p>
                &bull; Set start and end times accurately for automatic slot
                calculation.
              </p>
              <p>
                &bull; Draft schedules are hidden from the public until you
                click &quot;Publish&quot;.
              </p>
              <p>
                &bull; Ensure your Google Meet or telemedicine link is active
                and valid.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { StatsCard } from "@/components/dashboard/stats-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMyAppointments, useMe, usePatientAnalytics } from "@/hooks";
import { format } from "date-fns";
import {
  Activity,
  ArrowRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  HeartPulse,
  Plus,
  Stethoscope,
  Video,
  Wallet,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PatientDashboardPage() {
  const router = useRouter();
  const { data: meData } = useMe();
  const { data: analyticsData, isLoading: analyticsLoading } =
    usePatientAnalytics();
  const { data: appointmentsData, isLoading: appointmentsLoading } =
    useGetMyAppointments({ limit: 5 });

  const patientName = meData?.data?.name || "Patient";
  const analytics = analyticsData?.data;
  const recentAppointments = Array.isArray(appointmentsData?.data)
    ? appointmentsData.data
    : [];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 p-6 sm:p-8 text-white shadow-skeuo-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-800/60 px-3 py-0.5 text-xs font-semibold text-blue-200">
              <HeartPulse className="size-3.5 text-teal-400" />
              <span>Personal Telehealth Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Welcome back, {patientName}
            </h1>
            <p className="text-xs sm:text-sm text-blue-200/90 max-w-xl">
              Manage your healthcare consultations, upcoming physician
              appointments, medical records, and bKash receipts from your portal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link href="/doctors">
              <Button
                variant="default"
                size="sm"
                className="border-teal-400/30 bg-teal-600 hover:bg-teal-500 text-white shadow-skeuo-btn"
              >
                <Plus className="size-4" />
                Book Appointment
              </Button>
            </Link>
            <Link href="/dashboard/my-appointments">
              <Button
                variant="outline"
                size="sm"
                className="border-blue-400/30 bg-blue-950/40 text-white hover:bg-blue-950/60"
              >
                View All Consultations
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Analytics KPI Row */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Clinical Consultation Overview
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
              title="Upcoming Visits"
              value={analytics?.upcomingAppointments ?? 0}
              subtitle="Confirmed appointments"
              icon={CalendarCheck}
              variant="blue"
            />
            <StatsCard
              title="Completed Visits"
              value={analytics?.completedAppointments ?? 0}
              subtitle="Finished consultations"
              icon={CheckCircle2}
              variant="teal"
            />
            <StatsCard
              title="Total Spent"
              value={`৳${analytics?.totalAmountSpent ?? 0}`}
              subtitle="Consultation payments"
              icon={Wallet}
              variant="emerald"
            />
            <StatsCard
              title="Cancelled / Refunded"
              value={analytics?.cancelledAppointments ?? 0}
              subtitle={`৳${analytics?.totalRefunded ?? 0} refunded`}
              icon={XCircle}
              variant="amber"
            />
          </div>
        )}
      </div>

      {/* Quick Action & Recent Consultations */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Recent Appointments (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="size-4.5 text-blue-600" />
              <span>Recent Consultations</span>
            </h2>
            <Link
              href="/dashboard/my-appointments"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
            >
              <span>See Full History</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>

          {appointmentsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-2xl" />
              ))}
            </div>
          ) : recentAppointments.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title="No Appointments Yet"
              description="You have not booked any appointments yet. Discover verified medical doctors and reserve your first visit."
              actionLabel="Find a Doctor"
              onAction={() => router.push("/doctors")}
            />
          ) : (
            <div className="space-y-3">
              {recentAppointments.map((apt) => {
                const isPending = apt.status === "PENDING";
                const isConfirmed = apt.status === "CONFIRMED";
                const isOngoing = apt.status === "ONGOING";
                const isCompleted = apt.status === "COMPLETED";
                const isCancelled = apt.status === "CANCELLED";

                return (
                  <div
                    key={apt.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-4 shadow-skeuo transition-all hover:shadow-skeuo-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary">
                        <Stethoscope className="size-5" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900">
                            {apt.doctor?.name || "Specialist"}
                          </h4>
                          {apt.doctor?.specialization && (
                            <span className="text-xs text-teal-700 font-semibold">
                              ({apt.doctor.specialization})
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                          <span>
                            {apt.joiningTime
                              ? format(
                                  new Date(apt.joiningTime),
                                  "MMM d, yyyy • h:mm a",
                                )
                              : apt.schedule?.startDateTime
                                ? format(
                                    new Date(apt.schedule.startDateTime),
                                    "MMM d, yyyy • h:mm a",
                                  )
                                : "Scheduled"}
                          </span>
                          <span>&bull;</span>
                          <span className="font-semibold text-slate-800">
                            {apt.payment?.amount
                              ? `৳${apt.payment.amount}`
                              : "Standard fee"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {isPending && (
                        <Badge variant="warning">Pending Payment</Badge>
                      )}
                      {isConfirmed && (
                        <Badge variant="success">Confirmed</Badge>
                      )}
                      {isOngoing && (
                        <Badge variant="default" className="animate-pulse">
                          Live Consultation
                        </Badge>
                      )}
                      {isCompleted && (
                        <Badge variant="outline">Completed</Badge>
                      )}
                      {isCancelled && (
                        <Badge variant="destructive">Cancelled</Badge>
                      )}

                      <Link href="/dashboard/my-appointments">
                        <Button variant="outline" size="xs">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Assist & Telehealth Guide (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Activity className="size-4.5 text-teal-600" />
            <span>Patient Quick Access</span>
          </h2>

          <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-5 shadow-skeuo space-y-3">
            <Link
              href="/doctors"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white shadow-skeuo-sm hover:border-blue-300 hover:shadow-skeuo transition-all group"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200 shadow-skeuo-inset-sm group-hover:scale-105 transition-transform">
                <Stethoscope className="size-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-slate-900">
                  Find a Specialist
                </h4>
                <p className="text-[11px] text-slate-500">
                  Browse verified doctors & book slots
                </p>
              </div>
              <ArrowRight className="size-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
            </Link>

            <Link
              href="/dashboard/my-appointments"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white shadow-skeuo-sm hover:border-teal-300 hover:shadow-skeuo transition-all group"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600 border border-teal-200 shadow-skeuo-inset-sm group-hover:scale-105 transition-transform">
                <Video className="size-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-slate-900">
                  Video Consultations
                </h4>
                <p className="text-[11px] text-slate-500">
                  Join calls, upload records & view Rx
                </p>
              </div>
              <ArrowRight className="size-3.5 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" />
            </Link>

            <Link
              href="/dashboard/payments"
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white shadow-skeuo-sm hover:border-emerald-300 hover:shadow-skeuo transition-all group"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-skeuo-inset-sm group-hover:scale-105 transition-transform">
                <CreditCard className="size-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-slate-900">
                  Payments & PDF Invoices
                </h4>
                <p className="text-[11px] text-slate-500">
                  Download invoices and refund receipts
                </p>
              </div>
              <ArrowRight className="size-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
            </Link>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 shadow-skeuo-inset-sm text-xs text-slate-600 space-y-1.5">
              <span className="font-bold text-slate-900 block">
                Preparation Checklist:
              </span>
              <p>&bull; Join video calls 5 minutes ahead of scheduled time.</p>
              <p>
                &bull; Upload recent test reports directly from My Appointments.
              </p>
              <p>
                &bull; Ensure a stable internet connection and microphone
                access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

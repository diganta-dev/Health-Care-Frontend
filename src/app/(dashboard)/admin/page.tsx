"use client";

import React from "react";
import Link from "next/link";
import { useAdminAnalytics, useMe } from "@/hooks";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { data: meData } = useMe();
  const { data: analyticsData, isLoading } = useAdminAnalytics();

  const adminName = meData?.data?.name || "Administrator";
  const analytics = analyticsData?.data;

  const pendingApps = analytics?.totalPendingDoctorApplications ?? 0;

  return (
    <div className="space-y-8">
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 p-6 sm:p-8 text-white shadow-skeuo-md">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-900/60 px-3 py-0.5 text-xs font-semibold text-blue-200">
              <ShieldCheck className="size-3.5 text-teal-400" />
              <span>Executive Clinical Management</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Hospital Operations Overview
            </h1>
            <p className="text-xs sm:text-sm text-blue-200/90 max-w-xl">
              Platform-wide telemetry, credential approvals, physician capacity,
              and bKash financial settlements.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link href="/admin/approve-doctor">
              <Button
                variant="default"
                size="sm"
                className="border-teal-400/30 bg-teal-600 hover:bg-teal-500 text-white shadow-skeuo-btn"
              >
                <FileCheck2 className="size-4" />
                Review Applications ({pendingApps})
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Pending Doctor Applications Alert Banner (if any) */}
      {pendingApps > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 to-amber-100/70 p-4 shadow-skeuo">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-skeuo-sm">
              <Clock className="size-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-900">
                {pendingApps} Physician Application{pendingApps > 1 ? "s" : ""}{" "}
                Awaiting Clinical Review
              </h4>
              <p className="text-xs text-amber-800">
                New doctors have submitted their credentials and BMDC
                registration for verification.
              </p>
            </div>
          </div>
          <Link href="/admin/approve-doctor" className="shrink-0">
            <Button
              variant="default"
              size="sm"
              className="border-amber-700/30 bg-gradient-to-b from-amber-600 to-amber-700 text-white shadow-skeuo-btn hover:from-amber-500 hover:to-amber-600"
            >
              Review Now &rarr;
            </Button>
          </Link>
        </div>
      )}

      {/* Top Financial & Physician Metrics */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Platform KPI Metrics
        </h2>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Platform Net Revenue"
              value={`৳${analytics?.totalRevenue ?? 0}`}
              subtitle={`৳${analytics?.totalRefunded ?? 0} total refunds`}
              icon={Wallet}
              variant="blue"
            />
            <StatsCard
              title="Registered Patients"
              value={analytics?.totalPatients ?? 0}
              subtitle="Active patient accounts"
              icon={Users}
              variant="teal"
            />
            <StatsCard
              title="Licensed Doctors"
              value={analytics?.totalDoctors ?? 0}
              subtitle={`${analytics?.totalApprovedDoctors ?? 0} approved, ${analytics?.totalPendingDoctorApplications ?? 0} pending`}
              icon={Stethoscope}
              variant="emerald"
            />
            <StatsCard
              title="Total Consultations"
              value={analytics?.totalAppointments ?? 0}
              subtitle={`${analytics?.totalCompletedAppointments ?? 0} completed successfully`}
              icon={CalendarCheck}
              variant="purple"
            />
          </div>
        )}
      </div>

      {/* Operational Breakdown & System Status */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Physician Credential Breakdown (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="size-4.5 text-blue-600" />
              <span>Physician Onboarding Status</span>
            </h2>
            <Link
              href="/admin/approve-doctor"
              className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
            >
              <span>Application Queue</span>
              <ArrowRight className="size-3" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo space-y-5">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-amber-200/90 bg-gradient-to-b from-amber-50 to-white p-3.5 shadow-skeuo-sm">
                <span className="text-2xl font-black text-amber-600">
                  {analytics?.totalPendingDoctorApplications ?? 0}
                </span>
                <p className="text-[11px] font-bold text-amber-800 uppercase mt-1">
                  Pending Review
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200/90 bg-gradient-to-b from-emerald-50 to-white p-3.5 shadow-skeuo-sm">
                <span className="text-2xl font-black text-emerald-600">
                  {analytics?.totalApprovedDoctors ?? 0}
                </span>
                <p className="text-[11px] font-bold text-emerald-800 uppercase mt-1">
                  Approved & Active
                </p>
              </div>

              <div className="rounded-xl border border-red-200/90 bg-gradient-to-b from-red-50 to-white p-3.5 shadow-skeuo-sm">
                <span className="text-2xl font-black text-red-600">
                  {analytics?.totalRejectedDoctors ?? 0}
                </span>
                <p className="text-[11px] font-bold text-red-800 uppercase mt-1">
                  Rejected
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200/80 pt-4 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                BMDC credentials, resume files, and consultation fees must be
                reviewed before approval.
              </span>
              <Link href="/admin/approve-doctor">
                <Button variant="outline" size="sm">
                  Go to Approvals
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Appointment Completion Status (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Activity className="size-4.5 text-teal-600" />
            <span>Consultation Telemetry</span>
          </h2>

          <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 bg-white shadow-skeuo-sm">
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="size-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">
                    Completed Sessions
                  </h4>
                  <p className="text-[10px] text-slate-500">
                    Finished telemedicine calls
                  </p>
                </div>
              </div>
              <span className="text-sm font-black text-emerald-600">
                {analytics?.totalCompletedAppointments ?? 0}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 bg-white shadow-skeuo-sm">
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-lg bg-red-100 text-red-700">
                  <XCircle className="size-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">
                    Cancelled Sessions
                  </h4>
                  <p className="text-[10px] text-slate-500">
                    Patient or physician cancellation
                  </p>
                </div>
              </div>
              <span className="text-sm font-black text-red-600">
                {analytics?.totalCancelledAppointments ?? 0}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 shadow-skeuo-inset-sm text-xs text-slate-600">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-slate-700">
                  Gateway Status
                </span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  bKash Live (Tokenized)
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Consultation charges are settled in Bangladeshi Taka (BDT).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

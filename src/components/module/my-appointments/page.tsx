"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  useCancelAppointment,
  useGetMyAppointments,
  usePayAppointment,
} from "@/hooks/appointment.hook";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { toast } from "@/components/ui/toast";
import { format } from "date-fns";
import {
  Activity,
  AlertCircle,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  FileText,
  HelpCircle,
  Stethoscope,
  Video,
  XCircle,
} from "lucide-react";

export default function AppointmentList() {
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("status");

  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useGetMyAppointments({
    page: 1,
    limit: 100,
  });

  const { mutate: payNow, isPending: payingPending } = usePayAppointment();
  const { mutate: cancelApt, isPending: cancelPending } =
    useCancelAppointment();

  // bKash Return Screens
  if (paymentStatus === "failure") {
    return (
      <div className="rounded-3xl border border-red-200/90 bg-gradient-to-b from-white to-red-50/40 p-8 shadow-skeuo-md text-center max-w-lg mx-auto space-y-4">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-red-200 bg-red-100/70 text-red-600 shadow-skeuo-sm mx-auto">
          <XCircle className="size-8" />
        </div>
        <h2 className="text-xl font-black text-slate-900">Payment Failed</h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Your bKash transaction was either cancelled or could not be completed.
          You can re-attempt payment from your pending appointments list below.
        </p>
        <div className="pt-2">
          <Link href="/dashboard/my-appointments">
            <Button variant="default">Back to My Appointments</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (paymentStatus === "success") {
    return (
      <div className="rounded-3xl border border-emerald-200/90 bg-gradient-to-b from-white to-emerald-50/40 p-8 shadow-skeuo-md text-center max-w-lg mx-auto space-y-4">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-100/70 text-emerald-600 shadow-skeuo-sm mx-auto">
          <CheckCircle2 className="size-8" />
        </div>
        <h2 className="text-xl font-black text-slate-900">
          Payment Confirmed!
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Your appointment is now officially confirmed. Please be prepared to
          join the video consultation link at the scheduled time.
        </p>
        <div className="pt-2">
          <Link href="/dashboard/my-appointments">
            <Button variant="default">View Confirmed Appointments</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handlePayNow = (appointmentId: string) => {
    payNow(
      { appointmentId },
      {
        onSuccess: (res) => {
          if (res?.data?.paymentURL) {
            window.location.href = res.data.paymentURL;
          } else {
            toast.add({
              title: "Payment Error",
              description: "Could not generate bKash payment URL.",
              type: "error",
            });
          }
        },
        onError: (err: any) => {
          toast.add({
            title: "Payment Failed",
            description: err?.message || "Failed to initiate payment.",
            type: "error",
          });
        },
      },
    );
  };

  const handleCancel = (appointmentId: string) => {
    if (!confirm("Are you sure you want to cancel this appointment?")) return;

    setCancellingId(appointmentId);
    cancelApt(
      { appointmentId },
      {
        onSuccess: () => {
          toast.add({
            title: "Appointment Cancelled",
            description: "Your appointment has been cancelled successfully.",
            type: "success",
          });
          setCancellingId(null);
        },
        onError: (err: any) => {
          toast.add({
            title: "Cancellation Failed",
            description: err?.message || "Could not cancel appointment.",
            type: "error",
          });
          setCancellingId(null);
        },
      },
    );
  };

  const allAppointments = data?.data?.appointments || [];

  const filteredAppointments = allAppointments.filter((apt) => {
    if (activeTab === "ALL") return true;
    return apt.status === activeTab;
  });

  const tabOptions = [
    { label: "All Visits", value: "ALL", count: allAppointments.length },
    {
      label: "Pending Payment",
      value: "PENDING",
      count: allAppointments.filter((a) => a.status === "PENDING").length,
    },
    {
      label: "Confirmed",
      value: "CONFIRMED",
      count: allAppointments.filter((a) => a.status === "CONFIRMED").length,
    },
    {
      label: "Completed",
      value: "COMPLETED",
      count: allAppointments.filter((a) => a.status === "COMPLETED").length,
    },
    {
      label: "Cancelled",
      value: "CANCELLED",
      count: allAppointments.filter((a) => a.status === "CANCELLED").length,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {tabOptions.map((tab) => {
          const isSelected = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                isSelected
                  ? "border border-blue-600 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary"
                  : "border border-slate-300/80 bg-white text-slate-700 shadow-skeuo-sm hover:bg-slate-50"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-black ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 rounded-2xl w-full" />
          ))}
        </div>
      )}

      {/* Error State */}
      {!isLoading && isError && (
        <ErrorState
          title="Could Not Load Appointments"
          message={
            error instanceof Error
              ? error.message
              : "Failed to connect to appointments service."
          }
          onRetry={() => refetch()}
        />
      )}

      {/* Empty State */}
      {!isLoading && !isError && filteredAppointments.length === 0 && (
        <EmptyState
          icon={Calendar}
          title="No Appointments in this Category"
          description={
            activeTab === "ALL"
              ? "You haven't booked any medical visits yet. Select an available physician and reserve a slot."
              : `You have zero appointments marked as ${activeTab.toLowerCase()}.`
          }
          actionLabel="Find a Doctor"
          onAction={() => (window.location.href = "/doctors")}
        />
      )}

      {/* Appointments List */}
      {!isLoading && !isError && filteredAppointments.length > 0 && (
        <div className="space-y-4">
          {filteredAppointments.map((apt) => {
            const isPending = apt.status === "PENDING";
            const isConfirmed = apt.status === "CONFIRMED";
            const isOngoing = apt.status === "ONGOING";
            const isCompleted = apt.status === "COMPLETED";
            const isCancelled = apt.status === "CANCELLED";

            const meetingLink = apt.schedule?.meetingLink;

            return (
              <div
                key={apt.id}
                className="overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-5 shadow-skeuo transition-all hover:shadow-skeuo-md"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                  {/* Doctor & Schedule Details */}
                  <div className="flex items-start gap-4">
                    <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-600 to-blue-700 text-lg font-black text-white shadow-skeuo-btn-primary">
                      <Stethoscope className="size-6" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                          Dr. {apt.doctor?.name || "Specialist"}
                        </h3>
                        <span className="text-xs font-semibold text-teal-700">
                          ({apt.doctor?.specialization})
                        </span>
                        {isPending && (
                          <Badge variant="warning">Awaiting Payment</Badge>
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
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Clock className="size-3.5 text-blue-600" />
                          {apt.schedule?.startDateTime
                            ? format(
                                new Date(apt.schedule.startDateTime),
                                "EEEE, MMMM d, yyyy • h:mm a",
                              )
                            : "Scheduled"}
                        </span>
                        <span className="flex items-center gap-1 font-bold text-slate-800">
                          <CreditCard className="size-3.5 text-slate-400" />
                          Fee:{" "}
                          {apt.payment?.amount
                            ? `৳${apt.payment.amount}`
                            : "Standard"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0 border-t md:border-t-0 pt-3 md:pt-0">
                    {/* Pay with bKash Button */}
                    {isPending && (
                      <Button
                        variant="default"
                        size="sm"
                        disabled={payingPending}
                        onClick={() => handlePayNow(apt.id)}
                        className="border-pink-700/30 bg-gradient-to-b from-[#e2136e] to-[#b30e56] text-white hover:from-[#d11165] hover:to-[#9c0c4b] shadow-skeuo-btn"
                      >
                        <CreditCard className="size-3.5" />
                        <span>Pay with bKash</span>
                      </Button>
                    )}

                    {/* Join Meeting Button */}
                    {(isConfirmed || isOngoing) && meetingLink && (
                      <a
                        href={meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          variant="secondary"
                          size="sm"
                          className="border-teal-700/30 bg-gradient-to-b from-teal-600 to-teal-700 text-white shadow-skeuo-btn"
                        >
                          <Video className="size-3.5" />
                          <span>Join Video Consultation</span>
                          <ExternalLink className="size-3 ml-1" />
                        </Button>
                      </a>
                    )}

                    {/* View Prescription Button */}
                    {apt.prescriptionUrl && (
                      <a
                        href={apt.prescriptionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline" size="sm">
                          <FileText className="size-3.5 text-blue-600" />
                          <span>Prescription</span>
                        </Button>
                      </a>
                    )}

                    {/* Cancel Action */}
                    {(isPending || isConfirmed) && (
                      <Button
                        variant="softDestructive"
                        size="sm"
                        disabled={cancellingId === apt.id || cancelPending}
                        onClick={() => handleCancel(apt.id)}
                      >
                        <XCircle className="size-3.5" />
                        <span>
                          {cancellingId === apt.id ? "Cancelling..." : "Cancel"}
                        </span>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

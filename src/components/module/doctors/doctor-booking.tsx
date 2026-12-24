"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import {
  useBookAppointment,
  useGetTodayScheduleByDoctor,
  useMe,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { PublicDoctorScheduleSummary, Schedule } from "@/types";
import { format } from "date-fns";
import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface BookingConfirmation {
  schedule: Schedule | PublicDoctorScheduleSummary;
  paymentURL: string;
}

export default function DoctorBooking({
  doctorId,
  initialSchedules = [],
}: {
  doctorId: string;
  initialSchedules?: PublicDoctorScheduleSummary[];
}) {
  const router = useRouter();

  const { data: me, isPending: mePending } = useMe();
  const user = me?.data;
  const { data, isPending, error } = useGetTodayScheduleByDoctor({
    doctorId: user ? doctorId : undefined,
  });
  const { mutate: book, isPending: bookingPending } = useBookAppointment();
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null,
  );

  const schedules: (Schedule | PublicDoctorScheduleSummary)[] = user
    ? Array.isArray(data?.data)
      ? data.data
      : initialSchedules
    : initialSchedules;

  const handleBooking = (schedule: Schedule | PublicDoctorScheduleSummary) => {
    if (!mePending && !user) {
      router.push(`/login?redirect=/doctors/${doctorId}`);
      return;
    }

    if (user && user.role !== "PATIENT") {
      toast.add({
        title: "Patient Account Required",
        description:
          "Only patient accounts can book appointments. Sign in as a patient to reserve a slot.",
        type: "warning",
      });
      return;
    }

    book(
      { scheduleId: schedule.id },
      {
        onSuccess: (res) => {
          setConfirmation({ paymentURL: res.data.paymentURL, schedule });
        },
        onError: (err) => {
          toast.add({
            title: "Booking Failed",
            description: getApiErrorMessage(
              err,
              "Unable to book this slot. Please try again.",
            ),
            type: "error",
          });
        },
      },
    );
  };

  if (user && isPending) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Spinner />
          <span className="text-sm font-medium text-slate-500">
            Checking today&apos;s available clinical slots…
          </span>
        </div>
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-16 w-full rounded-2xl" />
      </div>
    );
  }

  if (user && error && schedules.length === 0) {
    return (
      <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-6 text-center text-xs text-amber-900 shadow-skeuo-sm space-y-2">
        <p className="font-semibold">
          Unable to retrieve consultation slots right now.
        </p>
        <p className="text-slate-600">{getApiErrorMessage(error)}</p>
      </div>
    );
  }

  if (schedules.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center shadow-skeuo-inset-sm">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-400 shadow-skeuo-sm mb-3">
          <Calendar className="size-6" />
        </div>
        <h4 className="text-sm font-bold text-slate-900">
          No Slots Available Today
        </h4>
        <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
          This physician currently has no open consultation slots for today. You
          may check back tomorrow or browse other available specialists.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {schedules.map((schedule) => {
          const startTime = new Date(schedule.startDateTime);
          const endTime = new Date(schedule.endDateTime);
          const hasSlots = schedule.availableSlots > 0;

          return (
            <div
              key={schedule.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/80 p-4 shadow-skeuo transition-all hover:border-blue-300 hover:shadow-skeuo-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary shrink-0">
                  <Clock className="size-5" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {format(startTime, "h:mm a")} –{" "}
                      {format(endTime, "h:mm a")}
                    </span>
                    <span className="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.2 text-[10px] font-bold text-teal-700 shadow-skeuo-inset-sm">
                      {format(startTime, "eee, MMM d")}
                    </span>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Users className="size-3 text-slate-400" />
                    <span>
                      {schedule.availableSlots} of {schedule.totalSlots} slots
                      available
                    </span>
                  </p>
                </div>
              </div>

              <Button
                variant={hasSlots ? "default" : "outline"}
                disabled={!hasSlots || bookingPending}
                onClick={() => handleBooking(schedule)}
                className="shrink-0"
              >
                {bookingPending ? (
                  <>
                    <Spinner className="mr-1.5" />
                    <span>Booking...</span>
                  </>
                ) : hasSlots ? (
                  <>
                    <CalendarCheck className="size-4" />
                    <span>Reserve Slot</span>
                  </>
                ) : (
                  <span>Slot Full</span>
                )}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Booking Confirmation Dialog */}
      <Dialog
        open={!!confirmation}
        onOpenChange={(open) => {
          if (!open) setConfirmation(null);
        }}
      >
        <DialogContent className="sm:max-w-md rounded-3xl border border-slate-200/90 bg-white p-6 shadow-skeuo-lg">
          <DialogHeader className="text-left space-y-2">
            <div className="flex size-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-600 shadow-skeuo-sm">
              <CheckCircle2 className="size-6" />
            </div>
            <DialogTitle className="text-xl font-black text-slate-900">
              Appointment Reserved!
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Your appointment slot has been provisionally reserved. Please
              complete payment via bKash to confirm your consultation session.
            </DialogDescription>
          </DialogHeader>

          {confirmation && (
            <div className="my-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 shadow-skeuo-inset-sm space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Session Date</span>
                <span className="font-bold text-slate-900">
                  {format(
                    new Date(confirmation.schedule.startDateTime),
                    "EEEE, MMMM d, yyyy",
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Time Window</span>
                <span className="font-bold text-slate-900">
                  {format(
                    new Date(confirmation.schedule.startDateTime),
                    "h:mm a",
                  )}{" "}
                  –{" "}
                  {format(
                    new Date(confirmation.schedule.endDateTime),
                    "h:mm a",
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200/60 pt-2">
                <span className="text-slate-500 font-medium">
                  Payment Gateway
                </span>
                <span className="font-bold text-blue-700 flex items-center gap-1">
                  <CreditCard className="size-3.5" />
                  bKash Tokenized Checkout
                </span>
              </div>
            </div>
          )}

          <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setConfirmation(null);
                router.push("/dashboard/my-appointments");
              }}
              className="w-full sm:w-auto"
            >
              Pay Later
            </Button>
            <Button
              variant="default"
              onClick={() => {
                if (confirmation) {
                  window.location.href = confirmation.paymentURL;
                }
              }}
              className="w-full sm:w-auto border-pink-700/30 bg-gradient-to-b from-[#e2136e] to-[#b30e56] text-white hover:from-[#d11165] hover:to-[#9c0c4b] shadow-skeuo-btn"
            >
              <CreditCard className="size-4" />
              Pay Now with bKash
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

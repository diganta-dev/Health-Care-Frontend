"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import {
  useCancelAppointment,
  useDownloadInvoicePdf,
  useGetMyAppointments,
  usePayAppointment,
  useUploadMedicalRecord,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import { format } from "date-fns";
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  FileUp,
  Stethoscope,
  Video,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";

const ALLOWED_RECORD_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];
const MAX_RECORD_BYTES = 10 * 1024 * 1024;

export default function AppointmentList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("status");
  const paymentMessage = searchParams.get("message");
  const paymentError = searchParams.get("error");

  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingUploadAptRef = useRef<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useGetMyAppointments({
    page: 1,
    limit: 100,
  });

  const { mutate: payNow, isPending: payingPending } = usePayAppointment();
  const { mutate: cancelApt, isPending: cancelPending } =
    useCancelAppointment();
  const { mutate: uploadRecord } = useUploadMedicalRecord();
  const { mutate: downloadInvoice } = useDownloadInvoicePdf();

  // bKash Return Screens
  if (
    paymentStatus === "failure" ||
    paymentStatus === "cancel" ||
    paymentError === "payment_failed"
  ) {
    return (
      <div className="rounded-3xl border border-red-200/90 bg-gradient-to-b from-white to-red-50/40 p-8 shadow-skeuo-md text-center max-w-lg mx-auto space-y-4">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-red-200 bg-red-100/70 text-red-600 shadow-skeuo-sm mx-auto">
          <XCircle className="size-8" />
        </div>
        <h2 className="text-xl font-black text-slate-900">
          {paymentStatus === "cancel" ? "Payment Cancelled" : "Payment Failed"}
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          {paymentMessage ||
            (paymentStatus === "cancel"
              ? "Your bKash payment was cancelled. You can re-attempt payment anytime from your pending appointments list."
              : "Your bKash transaction could not be completed. You can re-attempt payment from your pending appointments list.")}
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
          Your appointment is now officially confirmed and your invoice PDF has
          been emailed to you. You can also download it from your appointment
          card below.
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
        onError: (err) => {
          toast.add({
            title: "Payment Failed",
            description: getApiErrorMessage(err, "Failed to initiate payment."),
            type: "error",
          });
        },
      },
    );
  };

  const handleCancel = (appointmentId: string) => {
    setCancellingId(appointmentId);
    cancelApt(
      { appointmentId },
      {
        onSuccess: (res) => {
          toast.add({
            title: "Appointment Cancelled",
            description: res?.data?.isRefunded
              ? "Your appointment was cancelled and your bKash refund has been processed."
              : "Your appointment has been cancelled successfully.",
            type: "success",
          });
          setCancellingId(null);
          setConfirmCancelId(null);
        },
        onError: (err) => {
          toast.add({
            title: "Cancellation Failed",
            description: getApiErrorMessage(
              err,
              "Could not cancel appointment.",
            ),
            type: "error",
          });
          setCancellingId(null);
        },
      },
    );
  };

  const triggerRecordUpload = (appointmentId: string) => {
    pendingUploadAptRef.current = appointmentId;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const appointmentId = pendingUploadAptRef.current;
    e.target.value = "";
    pendingUploadAptRef.current = null;

    if (!file || !appointmentId) return;

    if (!ALLOWED_RECORD_TYPES.includes(file.type)) {
      toast.add({
        title: "Invalid File Type",
        description: "Upload a PDF, JPG, PNG, or WEBP medical report.",
        type: "error",
      });
      return;
    }
    if (file.size > MAX_RECORD_BYTES) {
      toast.add({
        title: "File Too Large",
        description: "Medical record must be 10 MB or smaller.",
        type: "error",
      });
      return;
    }

    setUploadingId(appointmentId);
    uploadRecord(
      { appointmentId, file },
      {
        onSuccess: () => {
          toast.add({
            title: "Medical Record Uploaded",
            description: "Your report is now attached for the doctor.",
            type: "success",
          });
          setUploadingId(null);
        },
        onError: (err) => {
          toast.add({
            title: "Upload Failed",
            description: getApiErrorMessage(
              err,
              "Could not upload medical record.",
            ),
            type: "error",
          });
          setUploadingId(null);
        },
      },
    );
  };

  const handleDownloadInvoice = (paymentId: string) => {
    setDownloadingId(paymentId);
    downloadInvoice(paymentId, {
      onSuccess: (filename) => {
        toast.add({
          title: "PDF Downloaded",
          description: filename,
          type: "success",
        });
        setDownloadingId(null);
      },
      onError: (err) => {
        toast.add({
          title: "Download Failed",
          description: getApiErrorMessage(err, "Could not download invoice."),
          type: "error",
        });
        setDownloadingId(null);
      },
    });
  };

  const allAppointments = Array.isArray(data?.data) ? data.data : [];

  const filteredAppointments = allAppointments.filter((apt) => {
    if (activeTab === "ALL") return true;
    return apt.status === activeTab;
  });

  const tabOptions = [
    { label: "All Visits", value: "ALL", count: allAppointments.length },
    {
      label: "Pending",
      value: "PENDING",
      count: allAppointments.filter((a) => a.status === "PENDING").length,
    },
    {
      label: "Confirmed",
      value: "CONFIRMED",
      count: allAppointments.filter((a) => a.status === "CONFIRMED").length,
    },
    {
      label: "Ongoing",
      value: "ONGOING",
      count: allAppointments.filter((a) => a.status === "ONGOING").length,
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
      {/* Hidden shared file input for medical record upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        className="sr-only"
        onChange={handleFileChange}
      />

      {/* Tab Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {tabOptions.map((tab) => {
          const isSelected = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer shrink-0 ${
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
          message={getApiErrorMessage(
            error,
            "Failed to connect to appointments service.",
          )}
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
          onAction={() => router.push("/doctors")}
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
            const canDownloadInvoice =
              apt.payment?.id &&
              (apt.payment.status === "PAID" ||
                apt.payment.status === "REFUNDED");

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
                          {apt.doctor?.name || "Specialist"}
                        </h3>
                        {apt.doctor?.specialization && (
                          <span className="text-xs font-semibold text-teal-700">
                            ({apt.doctor.specialization})
                          </span>
                        )}
                        {apt.serialNumber && (
                          <Badge variant="softInfo">
                            Serial #{apt.serialNumber}
                          </Badge>
                        )}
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
                        {apt.payment?.status === "REFUNDED" && (
                          <Badge variant="softTeal">Refunded</Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Clock className="size-3.5 text-blue-600" />
                          {apt.joiningTime
                            ? format(
                                new Date(apt.joiningTime),
                                "EEEE, MMMM d, yyyy • h:mm a",
                              )
                            : apt.schedule?.startDateTime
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
                            : apt.doctor?.consultationFee
                              ? `৳${apt.doctor.consultationFee}`
                              : "Standard"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0">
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
                          <span>Join Video</span>
                          <ExternalLink className="size-3 ml-0.5" />
                        </Button>
                      </a>
                    )}

                    {/* Upload / View Medical Record */}
                    {!isCancelled && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={uploadingId === apt.id}
                        onClick={() => triggerRecordUpload(apt.id)}
                      >
                        <FileUp className="size-3.5 text-teal-600" />
                        <span>
                          {uploadingId === apt.id
                            ? "Uploading..."
                            : apt.recordUrl
                              ? "Replace Record"
                              : "Upload Record"}
                        </span>
                      </Button>
                    )}

                    {apt.recordUrl && (
                      <a
                        href={apt.recordUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline" size="sm">
                          <FileText className="size-3.5 text-slate-600" />
                          <span>Medical Record</span>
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

                    {/* Download Invoice / Refund Receipt PDF */}
                    {canDownloadInvoice && apt.payment?.id && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={downloadingId === apt.payment.id}
                        onClick={() =>
                          handleDownloadInvoice(apt.payment?.id as string)
                        }
                      >
                        <Download className="size-3.5 text-emerald-600" />
                        <span>
                          {downloadingId === apt.payment.id
                            ? "Downloading..."
                            : apt.payment.status === "REFUNDED"
                              ? "Receipt PDF"
                              : "Invoice PDF"}
                        </span>
                      </Button>
                    )}

                    {/* Cancel Action with Inline Confirmation */}
                    {(isPending || isConfirmed) &&
                      (confirmCancelId === apt.id ? (
                        <div className="flex items-center gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={cancellingId === apt.id}
                            onClick={() => setConfirmCancelId(null)}
                          >
                            Keep
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            disabled={cancellingId === apt.id || cancelPending}
                            onClick={() => handleCancel(apt.id)}
                          >
                            {cancellingId === apt.id
                              ? "Cancelling..."
                              : "Confirm Cancel"}
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="softDestructive"
                          size="sm"
                          onClick={() => setConfirmCancelId(apt.id)}
                        >
                          <XCircle className="size-3.5" />
                          <span>Cancel</span>
                        </Button>
                      ))}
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

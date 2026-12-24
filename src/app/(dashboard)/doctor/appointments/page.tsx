"use client";

import CreatePrescriptionDialog from "@/components/module/prescription/create-prescription-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import TablePagination from "@/components/ui/table-pagination";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import {
  useDownloadInvoicePdf,
  useGetDoctorAppointments,
  useUpdateAppointmentStatus,
  useUploadMedicalRecord,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { Appointment, AppointmentStatus } from "@/types";
import { format } from "date-fns";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Download,
  FilePlus2,
  FileText,
  FileUp,
  Radio,
  Users,
  Video,
} from "lucide-react";
import { useRef, useState } from "react";

const STATUS_TABS: ("ALL" | AppointmentStatus)[] = [
  "ALL",
  "PENDING",
  "CONFIRMED",
  "ONGOING",
  "COMPLETED",
  "CANCELLED",
];

const ALLOWED_RECORD_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function DoctorAppointmentsPage() {
  const [status, setStatus] = useState<"ALL" | AppointmentStatus>("ALL");
  const [page, setPage] = useState(1);
  const [rxTarget, setRxTarget] = useState<Appointment | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const pendingAptIdRef = useRef<string | null>(null);

  const { data, isLoading, isError, error, refetch } = useGetDoctorAppointments(
    {
      page,
      limit: 10,
      ...(status === "ALL" ? {} : { status }),
    },
  );

  const { mutate: updateStatus, isPending: updatingStatus } =
    useUpdateAppointmentStatus();
  const { mutate: uploadRecord } = useUploadMedicalRecord();
  const { mutate: downloadInvoice } = useDownloadInvoicePdf();

  const appointments = Array.isArray(data?.data) ? data.data : [];
  const totalPages = data?.meta?.totalPages ?? 1;

  const handleStatusChange = (
    appointmentId: string,
    next: "ONGOING" | "COMPLETED",
  ) => {
    updateStatus(
      { appointmentId, status: next },
      {
        onSuccess: () => {
          toast.add({
            title: "Status Updated",
            description: `Appointment marked as ${next.toLowerCase()}.`,
            type: "success",
          });
        },
        onError: (err) => {
          toast.add({
            title: "Update Failed",
            description: getApiErrorMessage(err),
            type: "error",
          });
        },
      },
    );
  };

  const handleRecordUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const appointmentId = pendingAptIdRef.current;
    e.target.value = "";
    pendingAptIdRef.current = null;
    if (!file || !appointmentId) return;

    if (!ALLOWED_RECORD_TYPES.includes(file.type)) {
      toast.add({
        title: "Invalid File Type",
        description: "Upload a PDF, JPG, PNG, or WEBP file.",
        type: "error",
      });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.add({
        title: "File Too Large",
        description: "File must be 10 MB or smaller.",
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
            description: "Attached successfully.",
            type: "success",
          });
          setUploadingId(null);
        },
        onError: (err) => {
          toast.add({
            title: "Upload Failed",
            description: getApiErrorMessage(err),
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
          description: getApiErrorMessage(err),
          type: "error",
        });
        setDownloadingId(null);
      },
    });
  };

  return (
    <div className="space-y-6">
      <input
        ref={fileRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        className="sr-only"
        onChange={handleRecordUpload}
      />

      <div className="border-b border-slate-200/80 pb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 shadow-skeuo-sm mb-1.5">
          <CalendarCheck className="size-3" />
          <span>Clinical Consultations</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Patient Appointments & Prescriptions
        </h1>
        <p className="text-xs text-slate-500">
          Start or complete sessions, inspect patient medical reports, and issue
          signed digital PDF prescriptions.
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        <Tabs
          value={status}
          onValueChange={(val) => {
            setStatus(val as "ALL" | AppointmentStatus);
            setPage(1);
          }}
        >
          <TabsList>
            {STATUS_TABS.map((s) => (
              <TabsTrigger key={s} value={s} className="text-xs">
                {s === "ALL" ? "All" : s}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState
          title="Could Not Load Appointments"
          message={getApiErrorMessage(error)}
          onRetry={() => refetch()}
        />
      ) : appointments.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Appointments Found"
          description="There are no appointments matching this status filter yet."
        />
      ) : (
        <div className="space-y-4">
          {appointments.map((apt) => {
            const isConfirmed = apt.status === "CONFIRMED";
            const isOngoing = apt.status === "ONGOING";
            const isCompleted = apt.status === "COMPLETED";
            const isCancelled = apt.status === "CANCELLED";
            const canDownloadInvoice =
              apt.payment?.id &&
              (apt.payment.status === "PAID" ||
                apt.payment.status === "REFUNDED");

            return (
              <div
                key={apt.id}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-skeuo"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">
                      {apt.patient?.name || "Patient"}
                    </h3>
                    {apt.serialNumber && (
                      <Badge variant="softInfo">#{apt.serialNumber}</Badge>
                    )}
                    {apt.status === "PENDING" && (
                      <Badge variant="warning">Pending Payment</Badge>
                    )}
                    {isConfirmed && <Badge variant="success">Confirmed</Badge>}
                    {isOngoing && (
                      <Badge variant="default" className="animate-pulse">
                        Ongoing
                      </Badge>
                    )}
                    {isCompleted && <Badge variant="outline">Completed</Badge>}
                    {isCancelled && (
                      <Badge variant="destructive">Cancelled</Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    {apt.patient?.email}
                    {apt.patient?.contactNumber
                      ? ` • ${apt.patient.contactNumber}`
                      : ""}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Clock className="size-3.5 text-teal-600" />
                    {apt.joiningTime
                      ? format(new Date(apt.joiningTime), "MMM d, yyyy • h:mm a")
                      : apt.schedule?.startDateTime
                        ? format(
                            new Date(apt.schedule.startDateTime),
                            "MMM d, yyyy • h:mm a",
                          )
                        : "Scheduled"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isConfirmed && (
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={updatingStatus}
                      onClick={() => handleStatusChange(apt.id, "ONGOING")}
                    >
                      <Radio className="size-3.5" />
                      Start Session
                    </Button>
                  )}

                  {isOngoing && (
                    <Button
                      variant="default"
                      size="sm"
                      disabled={updatingStatus}
                      onClick={() => handleStatusChange(apt.id, "COMPLETED")}
                    >
                      <CheckCircle2 className="size-3.5" />
                      Mark Completed
                    </Button>
                  )}

                  {(isConfirmed || isOngoing) && apt.schedule?.meetingLink && (
                    <a
                      href={apt.schedule.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm">
                        <Video className="size-3.5" />
                        Join Video
                      </Button>
                    </a>
                  )}

                  {!isCancelled && (
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={uploadingId === apt.id}
                      onClick={() => {
                        pendingAptIdRef.current = apt.id;
                        fileRef.current?.click();
                      }}
                    >
                      <FileUp className="size-3.5 text-teal-600" />
                      {uploadingId === apt.id
                        ? "Uploading..."
                        : apt.recordUrl
                          ? "Replace Record"
                          : "Upload Record"}
                    </Button>
                  )}

                  {apt.recordUrl && (
                    <a
                      href={apt.recordUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm">
                        <FileText className="size-3.5" />
                        Record
                      </Button>
                    </a>
                  )}

                  {isCompleted && !apt.prescriptionUrl && (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => setRxTarget(apt)}
                    >
                      <FilePlus2 className="size-3.5" />
                      Write Rx
                    </Button>
                  )}

                  {apt.prescriptionUrl && (
                    <a
                      href={apt.prescriptionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm">
                        <FileText className="size-3.5 text-blue-600" />
                        View Rx
                      </Button>
                    </a>
                  )}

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
                      Invoice
                    </Button>
                  )}
                </div>
              </div>
            );
          })}

          <TablePagination
            totalPages={totalPages}
            page={page}
            handlePageChange={setPage}
          />
        </div>
      )}

      <CreatePrescriptionDialog
        appointmentId={rxTarget?.id ?? null}
        patientName={rxTarget?.patient?.name}
        onClose={() => setRxTarget(null)}
      />
    </div>
  );
}

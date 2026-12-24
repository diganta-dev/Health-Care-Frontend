"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { useDownloadInvoicePdf, useGetAllAppointments } from "@/hooks";
import { useDebunce } from "@/hooks/debounce.hook";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { AppointmentStatus } from "@/types";
import { format } from "date-fns";
import { CalendarCheck, Download, FileText, Search } from "lucide-react";
import { useState } from "react";

const STATUS_TABS: ("ALL" | AppointmentStatus)[] = [
  "ALL",
  "PENDING",
  "CONFIRMED",
  "ONGOING",
  "COMPLETED",
  "CANCELLED",
];

export default function AdminAppointmentsPage() {
  const [status, setStatus] = useState<"ALL" | AppointmentStatus>("ALL");
  const [patientEmail, setPatientEmail] = useState("");
  const [doctorEmail, setDoctorEmail] = useState("");
  const [page, setPage] = useState(1);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const debouncedPatient = useDebunce(patientEmail, 400);
  const debouncedDoctor = useDebunce(doctorEmail, 400);

  const { data, isLoading, isError, error, refetch } = useGetAllAppointments({
    page,
    limit: 10,
    ...(status === "ALL" ? {} : { status }),
    ...(debouncedPatient.trim()
      ? { patientEmail: debouncedPatient.trim() }
      : {}),
    ...(debouncedDoctor.trim() ? { doctorEmail: debouncedDoctor.trim() } : {}),
  });

  const { mutate: downloadInvoice } = useDownloadInvoicePdf();
  const appointments = Array.isArray(data?.data) ? data.data : [];
  const totalPages = data?.meta?.totalPages ?? 1;

  const handleDownload = (paymentId: string) => {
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
      <div className="border-b border-slate-200/80 pb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 shadow-skeuo-sm mb-1.5">
          <CalendarCheck className="size-3" />
          <span>Consultation Oversight</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          All Platform Appointments
        </h1>
        <p className="text-xs text-slate-500">
          Inspect consultations across all patients and doctors, including
          attached records, prescriptions, and invoices.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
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

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input
                type="search"
                value={patientEmail}
                onChange={(e) => {
                  setPatientEmail(e.target.value);
                  setPage(1);
                }}
                placeholder="Patient email..."
                className="pl-8 h-9 w-full sm:w-48"
              />
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input
                type="search"
                value={doctorEmail}
                onChange={(e) => {
                  setDoctorEmail(e.target.value);
                  setPage(1);
                }}
                placeholder="Doctor email..."
                className="pl-8 h-9 w-full sm:w-48"
              />
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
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
            icon={CalendarCheck}
            title="No Appointments Found"
            description="No consultations matched the selected filters."
          />
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead className="text-right">Documents</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments.map((apt) => {
                    const canDownload =
                      apt.payment?.id &&
                      (apt.payment.status === "PAID" ||
                        apt.payment.status === "REFUNDED");
                    return (
                      <TableRow key={apt.id}>
                        <TableCell>
                          <div className="font-medium">
                            {apt.patient?.name || "—"}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {apt.patient?.email || ""}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">
                            {apt.doctor?.name || "—"}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {apt.doctor?.specialization || ""}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs">
                          {apt.joiningTime
                            ? format(
                                new Date(apt.joiningTime),
                                "MMM d, yyyy h:mm a",
                              )
                            : apt.schedule?.startDateTime
                              ? format(
                                  new Date(apt.schedule.startDateTime),
                                  "MMM d, yyyy h:mm a",
                                )
                              : "—"}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              apt.status === "CONFIRMED"
                                ? "softSuccess"
                                : apt.status === "PENDING"
                                  ? "softWarning"
                                  : apt.status === "CANCELLED"
                                    ? "softDestructive"
                                    : apt.status === "ONGOING"
                                      ? "default"
                                      : "outline"
                            }
                          >
                            {apt.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs font-semibold">
                          {apt.payment ? (
                            <span>
                              ৳{apt.payment.amount} ({apt.payment.status})
                            </span>
                          ) : (
                            "—"
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1.5">
                            {apt.recordUrl && (
                              <a
                                href={apt.recordUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Button variant="outline" size="xs">
                                  <FileText className="size-3" />
                                  Record
                                </Button>
                              </a>
                            )}
                            {apt.prescriptionUrl && (
                              <a
                                href={apt.prescriptionUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Button variant="outline" size="xs">
                                  <FileText className="size-3 text-blue-600" />
                                  Rx
                                </Button>
                              </a>
                            )}
                            {canDownload && apt.payment?.id && (
                              <Button
                                variant="outline"
                                size="xs"
                                disabled={downloadingId === apt.payment.id}
                                onClick={() =>
                                  handleDownload(apt.payment?.id as string)
                                }
                              >
                                <Download className="size-3 text-emerald-600" />
                                PDF
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            <TablePagination
              totalPages={totalPages}
              page={page}
              handlePageChange={setPage}
            />
          </div>
        )}
      </div>
    </div>
  );
}

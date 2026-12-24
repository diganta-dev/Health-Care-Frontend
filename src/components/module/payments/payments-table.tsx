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
import {
  useDownloadInvoicePdf,
  useGetAllPayments,
  useGetMyPayments,
} from "@/hooks";
import { useDebunce } from "@/hooks/debounce.hook";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { PaymentParams, PaymentRecord, PaymentStatus } from "@/types";
import { format } from "date-fns";
import { CreditCard, Download, Search } from "lucide-react";
import { useState } from "react";

const STATUS_TABS: ("ALL" | PaymentStatus)[] = [
  "ALL",
  "PAID",
  "UNPAID",
  "REFUNDED",
  "FAILED",
  "CANCELLED",
];

function renderStatusBadge(status: PaymentStatus) {
  switch (status) {
    case "PAID":
    case "COMPLETED":
      return <Badge variant="softSuccess">{status}</Badge>;
    case "REFUNDED":
      return <Badge variant="softTeal">{status}</Badge>;
    case "UNPAID":
      return <Badge variant="softWarning">{status}</Badge>;
    case "FAILED":
    case "CANCELLED":
      return <Badge variant="softDestructive">{status}</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default function PaymentsTable({
  isAdmin = false,
}: {
  isAdmin?: boolean;
}) {
  const [status, setStatus] = useState<"ALL" | PaymentStatus>("ALL");
  const [emailInput, setEmailInput] = useState("");
  const debouncedEmail = useDebunce(emailInput, 400);
  const [page, setPage] = useState(1);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const params: PaymentParams = {
    page,
    limit: 10,
    ...(status === "ALL" ? {} : { status }),
    ...(isAdmin && debouncedEmail.trim() ? { email: debouncedEmail.trim() } : {}),
  };

  const patientQuery = useGetMyPayments(params, !isAdmin);
  const adminQuery = useGetAllPayments(params, isAdmin);
  const activeQuery = isAdmin ? adminQuery : patientQuery;

  const { mutate: downloadInvoice } = useDownloadInvoicePdf();

  const payments: PaymentRecord[] = Array.isArray(activeQuery.data?.data)
    ? activeQuery.data.data
    : [];
  const totalPages = activeQuery.data?.meta?.totalPages ?? 1;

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
          description: getApiErrorMessage(err, "Could not download invoice PDF."),
          type: "error",
        });
        setDownloadingId(null);
      },
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="overflow-x-auto pb-1">
          <Tabs
            value={status}
            onValueChange={(val) => {
              setStatus(val as "ALL" | PaymentStatus);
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

        {isAdmin && (
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              value={emailInput}
              onChange={(e) => {
                setEmailInput(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by patient email..."
              className="pl-9 h-9"
            />
          </div>
        )}
      </div>

      {activeQuery.isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      ) : activeQuery.isError ? (
        <ErrorState
          title="Could Not Load Payments"
          message={getApiErrorMessage(activeQuery.error)}
          onRetry={() => activeQuery.refetch()}
        />
      ) : payments.length === 0 ? (
        <EmptyState
          icon={CreditCard}
          title="No Payment Records Found"
          description="Transactions will appear here once appointments are booked and processed via bKash."
        />
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border bg-white overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  {isAdmin && <TableHead>Patient</TableHead>}
                  <TableHead>Doctor</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Trx ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => {
                  const canDownload =
                    payment.status === "PAID" || payment.status === "REFUNDED";
                  return (
                    <TableRow key={payment.id}>
                      {isAdmin && (
                        <TableCell>
                          <div className="font-medium">
                            {payment.appointment?.patient?.name || "—"}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {payment.appointment?.patient?.email || ""}
                          </div>
                        </TableCell>
                      )}
                      <TableCell>
                        <div className="font-medium">
                          {payment.appointment?.doctor?.name || "—"}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {payment.appointment?.doctor?.specialization || ""}
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold">
                        ৳{payment.amount}
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {payment.bkashTrxId || payment.refundTrxId || "—"}
                      </TableCell>
                      <TableCell>{renderStatusBadge(payment.status)}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {format(new Date(payment.createdAt), "MMM d, yyyy")}
                      </TableCell>
                      <TableCell className="text-right">
                        {canDownload ? (
                          <Button
                            variant="outline"
                            size="xs"
                            disabled={downloadingId === payment.id}
                            onClick={() => handleDownload(payment.id)}
                          >
                            <Download className="size-3" />
                            {downloadingId === payment.id
                              ? "Saving..."
                              : payment.status === "REFUNDED"
                                ? "Receipt"
                                : "Invoice"}
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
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
  );
}

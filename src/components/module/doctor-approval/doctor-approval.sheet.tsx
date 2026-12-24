"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { useApproveDoctor, useGetALlDoctors } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { ApproveDoctorPayload, DoctorParams } from "@/types";
import {
  Award,
  BriefcaseMedical,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Stethoscope,
  Wallet,
} from "lucide-react";
import { useState } from "react";

interface IProps extends DoctorParams {
  doctorId: string;
  onClose: () => void;
}

export default function DoctorApprovalSheet({
  doctorId,
  onClose,
  ...params
}: IProps) {
  const { data } = useGetALlDoctors(params, !!doctorId);
  const selectedDoctor = data?.data?.find((doctor) => doctor.id === doctorId);
  const [confirmRejection, setConfirmRejection] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const { mutate: verify, isPending } = useApproveDoctor();

  const handleClose = () => {
    setConfirmRejection(false);
    setRejectionReason("");
    onClose();
  };

  const handleReviewAction = (status: "APPROVED" | "REJECTED") => {
    const reviewData: ApproveDoctorPayload = {
      doctorId,
      verificationStatus: status,
      rejectionReason:
        status === "REJECTED" ? rejectionReason.trim() : undefined,
    };

    verify(reviewData, {
      onSuccess: (res) => {
        if (!res.success) {
          toast.add({
            title: "Server Failure",
            description:
              res?.message || "Something went wrong. Please try again",
            type: "error",
          });
          return;
        }
        toast.add({
          title:
            status === "APPROVED"
              ? "Doctor Approved"
              : "Doctor Application Rejected",
          description:
            status === "APPROVED"
              ? "Login credentials have been emailed to the physician."
              : "The physician has been notified with the rejection reason.",
          type: "success",
        });
        handleClose();
      },
      onError: (err) => {
        toast.add({
          title: "Review Failed",
          description: getApiErrorMessage(
            err,
            "Failed to update doctor status.",
          ),
          type: "error",
        });
      },
    });
  };

  const canReview =
    selectedDoctor?.verificationStatus === "PENDING" &&
    selectedDoctor?.user?.emailVerified;

  return (
    <Sheet open={!!doctorId} onOpenChange={(open) => !open && handleClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-lg overflow-y-auto flex flex-col"
      >
        <SheetHeader className="pb-4 border-b">
          <div className="flex items-start justify-between gap-3">
            <div>
              <SheetTitle className="text-lg font-bold">
                {selectedDoctor?.name || "Doctor Application"}
              </SheetTitle>
              <SheetDescription className="text-xs mt-0.5">
                {canReview
                  ? "Inspect credentials carefully. Approval or rejection cannot be undone."
                  : "Application credential summary."}
              </SheetDescription>
            </div>
            {selectedDoctor?.verificationStatus === "PENDING" && (
              <Badge variant="softWarning">Pending</Badge>
            )}
            {selectedDoctor?.verificationStatus === "APPROVED" && (
              <Badge variant="softSuccess">Approved</Badge>
            )}
            {selectedDoctor?.verificationStatus === "REJECTED" && (
              <Badge variant="softDestructive">Rejected</Badge>
            )}
          </div>
        </SheetHeader>

        {selectedDoctor && (
          <div className="flex-1 space-y-4 py-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-xs">
                <Mail className="size-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{selectedDoctor.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Phone className="size-3.5 text-slate-500 shrink-0" />
                <span>{selectedDoctor.contactNumber || "Not provided"}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Stethoscope className="size-3.5 text-teal-600 shrink-0" />
                <span>{selectedDoctor.specialization}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Award className="size-3.5 text-blue-600 shrink-0" />
                <span className="font-mono">
                  {selectedDoctor.licenseNumber}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <BriefcaseMedical className="size-3.5 text-slate-500 shrink-0" />
                <span>{selectedDoctor.experienceYears} yrs experience</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Wallet className="size-3.5 text-emerald-600 shrink-0" />
                <span>
                  {selectedDoctor.consultationFee
                    ? `৳${selectedDoctor.consultationFee}`
                    : "Not set"}
                </span>
              </div>
              {selectedDoctor.address && (
                <div className="sm:col-span-2 flex items-start gap-2 text-xs">
                  <MapPin className="size-3.5 text-slate-500 shrink-0 mt-0.5" />
                  <span>{selectedDoctor.address}</span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Qualifications
              </h4>
              <p className="text-sm text-slate-800 rounded-xl border bg-white p-3">
                {selectedDoctor.qualifications}
              </p>
            </div>

            {selectedDoctor.bio && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Professional Bio
                </h4>
                <p className="text-xs leading-relaxed text-slate-700 rounded-xl border bg-white p-3">
                  {selectedDoctor.bio}
                </p>
              </div>
            )}

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Verification Documents
              </h4>
              {selectedDoctor.resume ? (
                <a
                  href={selectedDoctor.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border bg-white px-3 py-2.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="size-4" />
                    Resume / Curriculum Vitae
                  </span>
                  <ExternalLink className="size-3.5" />
                </a>
              ) : (
                <p className="text-xs text-muted-foreground">No resume attached.</p>
              )}

              {Array.isArray(selectedDoctor.additionalFiles) &&
                selectedDoctor.additionalFiles.length > 0 && (
                  <div className="space-y-1.5">
                    {selectedDoctor.additionalFiles.map((file, idx) => (
                      <a
                        key={file.publicId || file.url || idx}
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <FileText className="size-3.5 text-slate-500" />
                          Supporting Document #{idx + 1}
                        </span>
                        <ExternalLink className="size-3.5 text-slate-400" />
                      </a>
                    ))}
                  </div>
                )}
            </div>

            {selectedDoctor.rejectionReason && (
              <div className="space-y-1.5 rounded-xl border border-red-200 bg-red-50 p-3">
                <h4 className="text-xs font-bold text-red-800">
                  Rejection Reason
                </h4>
                <p className="text-xs text-red-700">
                  {selectedDoctor.rejectionReason}
                </p>
              </div>
            )}
          </div>
        )}

        <SheetFooter className="border-t pt-4">
          {canReview ? (
            confirmRejection ? (
              <div className="flex flex-col gap-3 w-full">
                <Textarea
                  placeholder="Enter reason for rejection..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                />
                <div className="flex gap-2 justify-end">
                  <Button
                    disabled={!rejectionReason.trim() || isPending}
                    onClick={() => handleReviewAction("REJECTED")}
                    variant="destructive"
                  >
                    {isPending ? "Confirming..." : "Confirm Rejection"}
                  </Button>
                  <Button
                    disabled={isPending}
                    onClick={() => setConfirmRejection(false)}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex gap-3 w-full">
                <Button
                  disabled={isPending}
                  onClick={() => setConfirmRejection(true)}
                  variant="destructive"
                  className="flex-1"
                >
                  Reject
                </Button>
                <Button
                  disabled={isPending}
                  onClick={() => handleReviewAction("APPROVED")}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {isPending ? "Approving..." : "Approve"}
                </Button>
              </div>
            )
          ) : (
            <Button variant="outline" onClick={handleClose} className="w-full">
              Close
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import { useSuspenseGetALlDoctors } from "@/hooks";
import type { Doctor, DoctorParams } from "@/types";
import type { Dispatch, SetStateAction } from "react";

interface IProps extends DoctorParams {
  handleReview: Dispatch<SetStateAction<string>>;
  handlePageChange: Dispatch<SetStateAction<number>>;
}

export default function DoctorApprovalTable({
  handleReview,
  handlePageChange,
  ...params
}: IProps) {
  const { data } = useSuspenseGetALlDoctors(params);
  const doctors = Array.isArray(data?.data) ? data.data : [];

  if (doctors.length === 0) {
    return (
      <div className="p-10 text-center text-sm text-muted-foreground">
        No doctor applications matched your current filter.
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>License No.</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Contact No</TableHead>
              <TableHead>Specialization</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {doctors.map((doctor: Doctor) => {
              const isPending = doctor.verificationStatus === "PENDING";
              const isApproved = doctor.verificationStatus === "APPROVED";
              return (
                <TableRow key={doctor.id}>
                  <TableCell className="font-medium">{doctor.name}</TableCell>
                  <TableCell className="font-mono text-xs">
                    {doctor.licenseNumber}
                  </TableCell>
                  <TableCell>{doctor.email}</TableCell>
                  <TableCell>{doctor.contactNumber || "-"}</TableCell>
                  <TableCell>{doctor.specialization}</TableCell>
                  <TableCell>
                    {isPending && (
                      <Badge variant="softWarning">Pending</Badge>
                    )}
                    {isApproved && (
                      <Badge variant="softSuccess">Approved</Badge>
                    )}
                    {doctor.verificationStatus === "REJECTED" && (
                      <Badge variant="softDestructive">Rejected</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {!doctor.user?.emailVerified ? (
                      <Button variant="outline" size="sm" disabled>
                        Email Unverified
                      </Button>
                    ) : (
                      <Button
                        onClick={() => handleReview(doctor.id)}
                        variant={isPending ? "default" : "outline"}
                        size="sm"
                      >
                        {isPending ? "Review" : "View Details"}
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <div className="my-5 px-4">
        <TablePagination
          totalPages={data?.meta?.totalPages ?? 1}
          handlePageChange={handlePageChange}
          page={params.page ?? 1}
        />
      </div>
    </>
  );
}

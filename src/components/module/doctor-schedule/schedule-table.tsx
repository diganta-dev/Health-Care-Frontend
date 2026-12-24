"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TablePagination from "@/components/ui/table-pagination";
import {
  useSuspenseAllSchedules,
  useSuspenseMySchedules,
} from "@/hooks/schedule.hook";
import type { Schedule, ScheduleParams } from "@/types";
import type { Dispatch, SetStateAction } from "react";
import ScheduleActions from "./schedule-actions";

interface Props extends ScheduleParams {
  isAdmin?: boolean;
  onPageChange: Dispatch<SetStateAction<number>>;
}

function formatDateTime(value: string) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function ScheduleRows({
  schedules,
  isAdmin,
  totalPages,
  page,
  onPageChange,
}: {
  schedules: Schedule[];
  isAdmin: boolean;
  totalPages: number;
  page: number;
  onPageChange: Dispatch<SetStateAction<number>>;
}) {
  if (schedules.length === 0) {
    return (
      <div className="rounded-lg border p-10 text-center text-sm text-muted-foreground">
        No schedules found. Create a schedule to start accepting appointments.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {isAdmin && <TableHead>Doctor</TableHead>}
              <TableHead>Date & Time</TableHead>
              <TableHead>Slots</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schedules.map((schedule) => (
              <TableRow key={schedule.id}>
                {isAdmin && (
                  <TableCell>
                    <div className="font-medium">
                      {schedule.doctor?.name || "—"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {schedule.doctor?.specialization || ""}
                    </div>
                  </TableCell>
                )}
                <TableCell>
                  <div className="font-medium">
                    {formatDateTime(schedule.startDateTime)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    to {formatDateTime(schedule.endDateTime)}
                  </div>
                </TableCell>
                <TableCell>
                  {schedule.totalSlots - schedule.availableSlots}/
                  {schedule.totalSlots} booked
                </TableCell>
                <TableCell>
                  <span
                    className={`font-semibold text-xs ${
                      schedule.status === "PUBLISHED"
                        ? "text-emerald-600"
                        : "text-amber-600"
                    }`}
                  >
                    {schedule.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <ScheduleActions schedule={schedule} isAdmin={isAdmin} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <TablePagination
        totalPages={totalPages}
        page={page}
        handlePageChange={onPageChange}
      />
    </div>
  );
}

function DoctorScheduleTable({ onPageChange, ...params }: Omit<Props, "isAdmin">) {
  const { data } = useSuspenseMySchedules(params);
  return (
    <ScheduleRows
      schedules={Array.isArray(data?.data) ? data.data : []}
      isAdmin={false}
      totalPages={data?.meta?.totalPages ?? 1}
      page={params.page ?? 1}
      onPageChange={onPageChange}
    />
  );
}

function AdminScheduleTable({ onPageChange, ...params }: Omit<Props, "isAdmin">) {
  const { data } = useSuspenseAllSchedules(params);
  return (
    <ScheduleRows
      schedules={Array.isArray(data?.data) ? data.data : []}
      isAdmin={true}
      totalPages={data?.meta?.totalPages ?? 1}
      page={params.page ?? 1}
      onPageChange={onPageChange}
    />
  );
}

export default function ScheduleTable({
  isAdmin = false,
  onPageChange,
  ...params
}: Props) {
  if (isAdmin) {
    return <AdminScheduleTable {...params} onPageChange={onPageChange} />;
  }
  return <DoctorScheduleTable {...params} onPageChange={onPageChange} />;
}

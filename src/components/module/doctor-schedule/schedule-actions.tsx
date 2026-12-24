"use client";

import CreateScheduleForm from "@/components/form/create-schedule-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { useDeleteSchedule, usePublishSchedule } from "@/hooks/schedule.hook";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { Schedule } from "@/types";
import { useState } from "react";
import ScheduleDetailSheet from "./schedule-detail-sheet";

export default function ScheduleActions({
  schedule,
  isAdmin = false,
}: {
  schedule: Schedule;
  isAdmin?: boolean;
}) {
  const [detailOpen, setDetailOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { mutate: publish, isPending: publishPending } = usePublishSchedule();
  const { mutate: remove, isPending: deletePending } = useDeleteSchedule();

  const hasBookings = schedule.availableSlots !== schedule.totalSlots;
  const canDelete = schedule.status === "DRAFT" || !hasBookings;

  const handlePublish = () => {
    publish(schedule.id, {
      onSuccess: (res) => {
        if (!res.success) {
          toast.add({
            title: "Server Failure",
            description: res.message || "Something went wrong. Please try again",
            type: "error",
          });
          return;
        }
        toast.add({
          title: "Schedule Published",
          description: "Patients can now book slots.",
          type: "success",
        });
      },
      onError: (err) => {
        toast.add({
          title: "Publish Failed",
          description: getApiErrorMessage(
            err,
            "Something went wrong. Please try again.",
          ),
          type: "error",
        });
      },
    });
  };

  const handleDelete = () => {
    remove(schedule.id, {
      onSuccess: (res) => {
        if (!res.success) {
          toast.add({
            title: "Server Failure",
            description: res.message || "Something went wrong. Please try again",
            type: "error",
          });
          return;
        }
        toast.add({
          title: "Schedule Deleted",
          description: "Schedule removed successfully.",
          type: "success",
        });
        setConfirmDelete(false);
      },
      onError: (err) => {
        toast.add({
          title: "Delete Failed",
          description: getApiErrorMessage(
            err,
            "Something went wrong. Please try again.",
          ),
          type: "error",
        });
      },
    });
  };

  if (confirmDelete) {
    return (
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setConfirmDelete(false)}
          disabled={deletePending}
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={handleDelete}
          disabled={deletePending}
        >
          {deletePending ? "Deleting..." : "Confirm"}
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" size="sm" onClick={() => setDetailOpen(true)}>
          View
        </Button>
        <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
          Edit
        </Button>
        {schedule.status === "DRAFT" && (
          <Button size="sm" onClick={handlePublish} disabled={publishPending}>
            {publishPending ? "Publishing..." : "Publish"}
          </Button>
        )}
        {canDelete && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setConfirmDelete(true)}
          >
            Delete
          </Button>
        )}
      </div>

      <ScheduleDetailSheet
        schedule={schedule}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Schedule</DialogTitle>
            <DialogDescription>
              {hasBookings
                ? "Bookings exist for this schedule. You may update the consultation meeting link."
                : "Update the date, time window, or consultation meeting link."}
            </DialogDescription>
          </DialogHeader>
          <CreateScheduleForm
            schedule={schedule}
            isAdmin={isAdmin}
            handleClose={() => setEditOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}

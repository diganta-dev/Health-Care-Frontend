"use client";

import CreateScheduleForm from "@/components/form/create-schedule-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

export default function ScheduleCreateDialog({
  isAdmin = false,
}: {
  isAdmin?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="default" />}>
        Create Schedule
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Schedule</DialogTitle>
          <DialogDescription>
            New schedules start as Draft. Publish them when ready for patient
            booking.
          </DialogDescription>
        </DialogHeader>
        <CreateScheduleForm
          isAdmin={isAdmin}
          handleClose={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

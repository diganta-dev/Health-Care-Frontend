"use client";

import { useCreateSchedule, useGetALlDoctors, useUpdateSchedule } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { Schedule } from "@/types";
import { scheduleSchema } from "@/validation";
import { useForm } from "@tanstack/react-form";
import { format, startOfDay } from "date-fns";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

interface CreateScheduleFormProps {
  handleClose: () => void;
  schedule?: Schedule;
  isAdmin?: boolean;
}

export default function CreateScheduleForm({
  handleClose,
  schedule,
  isAdmin = false,
}: CreateScheduleFormProps) {
  const isEdit = !!schedule;
  const isBooked =
    !!schedule && schedule.availableSlots !== schedule.totalSlots;

  const { mutate: create, isPending: createPending } = useCreateSchedule();
  const { mutate: update, isPending: updatePending } = useUpdateSchedule();
  const { data: doctorsData } = useGetALlDoctors(
    { verificationStatus: "APPROVED", limit: 100, page: 1 },
    isAdmin && !isEdit,
  );
  const approvedDoctors = Array.isArray(doctorsData?.data)
    ? doctorsData.data
    : [];

  const isPending = createPending || updatePending;

  const defaultDate = schedule
    ? format(new Date(schedule.startDateTime), "yyyy-MM-dd")
    : "";
  const defaultStart = schedule
    ? format(new Date(schedule.startDateTime), "HH:mm")
    : "";
  const defaultEnd = schedule
    ? format(new Date(schedule.endDateTime), "HH:mm")
    : "";

  const form = useForm({
    defaultValues: {
      date: defaultDate,
      startTime: defaultStart,
      endTime: defaultEnd,
      meetingLink: schedule?.meetingLink ?? "",
      doctorId: schedule?.doctorId ?? "",
    },
    validators: {
      onSubmit: scheduleSchema,
    },
    onSubmit: ({ value }) => {
      if (isAdmin && !isEdit && !value.doctorId?.trim()) {
        toast.add({
          title: "Select a Doctor",
          description: "Please choose an approved doctor for this schedule.",
          type: "warning",
        });
        return;
      }

      const startDateTime = new Date(
        `${value.date}T${value.startTime}`,
      ).toISOString();
      const endDateTime = new Date(
        `${value.date}T${value.endTime}`,
      ).toISOString();

      if (isEdit && schedule) {
        update(
          {
            scheduleId: schedule.id,
            payload: isBooked
              ? { meetingLink: value.meetingLink.trim() }
              : {
                  startDateTime,
                  endDateTime,
                  meetingLink: value.meetingLink.trim(),
                },
          },
          {
            onSuccess: (res) => {
              if (!res.success) {
                toast.add({
                  title: "Update Failed",
                  description:
                    res.message || "Something went wrong. Please try again.",
                  type: "error",
                });
                return;
              }
              toast.add({
                title: "Schedule Updated",
                description: "Your changes have been saved.",
                type: "success",
              });
              handleClose();
            },
            onError: (err) => {
              toast.add({
                title: "Schedule Update Failed",
                description: getApiErrorMessage(
                  err,
                  "Could not update schedule. Please check your inputs.",
                ),
                type: "error",
              });
            },
          },
        );
        return;
      }

      create(
        {
          startDateTime,
          endDateTime,
          meetingLink: value.meetingLink.trim(),
          ...(isAdmin && value.doctorId ? { doctorId: value.doctorId } : {}),
        },
        {
          onSuccess: (res) => {
            if (!res.success) {
              toast.add({
                title: "Server Failure",
                description:
                  res.message || "Something went wrong. Please try again.",
                type: "error",
              });
              return;
            }
            toast.add({
              title: "Schedule Created",
              description: "Your schedule is saved as a draft.",
              type: "success",
            });
            handleClose();
          },
          onError: (err) => {
            toast.add({
              title: "Schedule Creation Failed",
              description: getApiErrorMessage(
                err,
                "Something went wrong. Please try again.",
              ),
              type: "error",
            });
          },
        },
      );
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <FieldGroup>
        {isAdmin && !isEdit && (
          <form.Field name="doctorId">
            {(field) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Approved Doctor</FieldLabel>
                <select
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  className="h-10 w-full rounded-xl border border-slate-300/80 bg-white px-3 text-sm outline-none focus-visible:border-blue-600 focus-visible:ring-3 focus-visible:ring-blue-500/20"
                >
                  <option value="">Select a doctor...</option>
                  {approvedDoctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} ({doc.specialization})
                    </option>
                  ))}
                </select>
              </Field>
            )}
          </form.Field>
        )}

        <form.Field name="date">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            const selected = field.state.value
              ? new Date(`${field.state.value}T00:00:00`)
              : undefined;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Date</FieldLabel>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        disabled={isBooked}
                      />
                    }
                  >
                    {selected ? format(selected, "PPP") : "Select Date"}
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={selected}
                      disabled={{ before: startOfDay(new Date()) }}
                      onSelect={(date) => {
                        if (date) {
                          field.handleChange(format(date, "yyyy-MM-dd"));
                          field.handleBlur();
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
                {isBooked && (
                  <p className="text-[11px] text-amber-700">
                    Date and time are locked after bookings exist; you can still
                    update the meeting link.
                  </p>
                )}
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <div className="grid grid-cols-2 gap-3">
          <form.Field name="startTime">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Start Time</FieldLabel>
                  <Input
                    type="time"
                    id={field.name}
                    name={field.name}
                    disabled={isBooked}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    className="bg-background"
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="endTime">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>End Time</FieldLabel>
                  <Input
                    type="time"
                    id={field.name}
                    name={field.name}
                    disabled={isBooked}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    className="bg-background"
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
        </div>

        <form.Field name="meetingLink">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Meeting Link</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  placeholder="https://meet.google.com/abc-defg-hij"
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  autoComplete="off"
                  aria-invalid={isInvalid}
                  value={field.state.value}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>

        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <Spinner /> {isEdit ? "Saving..." : "Submitting..."}
            </>
          ) : isEdit ? (
            "Save Changes"
          ) : (
            "Create Schedule"
          )}
        </Button>
      </FieldGroup>
    </form>
  );
}

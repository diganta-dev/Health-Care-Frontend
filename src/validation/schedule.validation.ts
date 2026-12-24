import z from "zod";

const MINIMUM_SLOT_MINUTE = 20;

function slotMinutes(startTime: string, endTime: string) {
  const [startHour, startMin] = startTime.split(":").map(Number);
  const [endHour, endMin] = endTime.split(":").map(Number);

  return endHour * 60 + endMin - (startHour * 60 + startMin);
}

export const scheduleSchema = z
  .object({
    date: z.string().min(1, "Date is required"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
    meetingLink: z
      .url("Please enter a valid consultation URL (e.g. https://meet.google.com/abc-defg-hij)")
      .trim(),
    doctorId: z.string(),
  })
  .refine((value) => value.startTime < value.endTime, {
    message: "End time must be after start time",
    path: ["endTime"],
  })
  .refine(
    (value) =>
      slotMinutes(value.startTime, value.endTime) >= MINIMUM_SLOT_MINUTE,
    {
      message: `Slot time must be at least ${MINIMUM_SLOT_MINUTE} min`,
      path: ["endTime"],
    },
  );

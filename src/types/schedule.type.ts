export type ScheduleStatus = "DRAFT" | "PUBLISHED";

export interface ScheduleDoctorSummary {
  id: string;
  userId?: string;
  name: string;
  email: string;
  specialization?: string;
  contactNumber?: string | null;
}

export interface Schedule {
  id: string;
  startDateTime: string;
  endDateTime: string;
  totalSlots: number;
  availableSlots: number;
  meetingLink: string | null;
  status: ScheduleStatus;
  doctorId: string;
  isDeleted?: boolean;
  createdAt: string;
  updatedAt: string;
  doctor?: ScheduleDoctorSummary;
}

export interface CreateSchedulePayload {
  startDateTime: string;
  endDateTime: string;
  meetingLink: string;
  doctorId?: string;
}

export interface UpdateSchedulePayload {
  startDateTime?: string;
  endDateTime?: string;
  meetingLink?: string;
}

export interface ScheduleParams {
  status?: ScheduleStatus;
  doctorId?: string;
  email?: string;
  searchTerm?: string;
  isDeleted?: "true" | "false";
  page?: number;
  limit?: number;
  sortBy?: "startDateTime" | "endDateTime" | "createdAt" | "availableSlots";
  sortOrder?: "desc" | "asc";
}

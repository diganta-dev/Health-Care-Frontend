import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types";
import {
  Appointment,
  BookAppointmentPayload,
  BookAppointmentResponse,
} from "@/types/appointment.type";

export function bookAppointment(payload: BookAppointmentPayload) {
  return apiClient<ApiResponse<BookAppointmentResponse>>(
    "/appointment/book-appointment",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function payAppointment(payload: { appointmentId: string }) {
  return apiClient<ApiResponse<{ paymentURL: string }>>(
    "/appointment/pay-appointment",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function cancelAppointment(payload: { appointmentId: string }) {
  return apiClient<ApiResponse<unknown>>("/appointment/cancel-appointment", {
    method: "POST",
    body: payload,
  });
}

export function updateAppointmentStatus(
  appointmentId: string,
  payload: { status: "ONGOING" | "COMPLETED" },
) {
  return apiClient<ApiResponse<Appointment>>(
    `/appointment/update-appointment-status/${appointmentId}`,
    {
      method: "PATCH",
      body: payload,
    },
  );
}

export function getMyAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  return apiClient<
    ApiResponse<{
      appointments: Appointment[];
      totalAppointments: number;
      totalPages: number;
      currentPage: number;
    }>
  >("/appointment/my-appointments", {
    params,
  });
}

export function getDoctorAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  return apiClient<
    ApiResponse<{
      appointments: Appointment[];
      totalAppointments: number;
      totalPages: number;
      currentPage: number;
    }>
  >("/appointment/doctor-appointments", {
    params,
  });
}

export function getAllAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
  doctorEmail?: string;
  patientEmail?: string;
}) {
  return apiClient<
    ApiResponse<{
      appointments: Appointment[];
      totalAppointments: number;
      totalPages: number;
      currentPage: number;
    }>
  >("/appointment/all-appointments", {
    params,
  });
}

export function getAppointmentById(appointmentId: string) {
  return apiClient<ApiResponse<Appointment>>(`/appointment/${appointmentId}`);
}

import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  Appointment,
  AppointmentParams,
  BookAppointmentPayload,
  BookAppointmentResponse,
  CancelAppointmentPayload,
  CancelAppointmentResponse,
  PayAppointmentPayload,
} from "@/types";

export function bookAppointment(payload: BookAppointmentPayload) {
  return apiClient<ApiResponse<BookAppointmentResponse>>(
    "/appointment/book-appointment",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function payAppointment(payload: PayAppointmentPayload) {
  return apiClient<ApiResponse<BookAppointmentResponse>>(
    "/appointment/pay-appointment",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function cancelAppointment(payload: CancelAppointmentPayload) {
  return apiClient<ApiResponse<CancelAppointmentResponse>>(
    "/appointment/cancel-appointment",
    {
      method: "POST",
      body: payload,
    },
  );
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

export function uploadMedicalRecord(appointmentId: string, file: File) {
  const formData = new FormData();
  formData.append("record", file);
  return apiClient<ApiResponse<Appointment>>(
    `/appointment/${appointmentId}/record`,
    {
      method: "POST",
      body: formData,
    },
  );
}

export function getMyAppointments(params?: AppointmentParams) {
  return apiClient<ApiResponse<Appointment[]>>(
    "/appointment/my-appointments",
    {
      params,
    },
  );
}

export function getDoctorAppointments(params?: AppointmentParams) {
  return apiClient<ApiResponse<Appointment[]>>(
    "/appointment/doctor-appointments",
    {
      params,
    },
  );
}

export function getAllAppointments(params?: AppointmentParams) {
  return apiClient<ApiResponse<Appointment[]>>(
    "/appointment/all-appointments",
    {
      params,
    },
  );
}

export function getAppointmentById(appointmentId: string) {
  return apiClient<ApiResponse<Appointment>>(`/appointment/${appointmentId}`);
}

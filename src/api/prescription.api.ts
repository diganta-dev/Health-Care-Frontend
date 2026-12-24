import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  Appointment,
  CreatePrescriptionPayload,
  PrescriptionResponse,
} from "@/types";

export function createPrescription(payload: CreatePrescriptionPayload) {
  return apiClient<ApiResponse<Appointment>>("/prescription/", {
    method: "POST",
    body: payload,
  });
}

export function getSinglePrescription(appointmentId: string) {
  return apiClient<ApiResponse<PrescriptionResponse>>(
    `/prescription/${appointmentId}`,
  );
}

import apiClient from "@/lib/apiClient";
import type {
  AdminAnalytics,
  ApiResponse,
  DoctorAnalytics,
  PatientAnalytics,
} from "@/types";

export function getAdminAnalytics() {
  return apiClient<ApiResponse<AdminAnalytics>>("/analytics/admin-analytics");
}

export function getDoctorAnalytics() {
  return apiClient<ApiResponse<DoctorAnalytics>>("/analytics/doctor-analytics");
}

export function getPatientAnalytics() {
  return apiClient<ApiResponse<PatientAnalytics>>(
    "/analytics/patient-analytics",
  );
}

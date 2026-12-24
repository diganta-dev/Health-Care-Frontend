import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  ApproveDoctorPayload,
  Doctor,
  DoctorApplicationPayload,
  DoctorParams,
  PublicDoctorParams,
  PublicDoctorProfile,
  Schedule,
  UpdateDoctorProfilePayload,
  User,
  VerifyOTPPayLoad,
} from "@/types";

export function applyAsDoctor(payload: DoctorApplicationPayload) {
  const formData = new FormData();
  formData.append("data", JSON.stringify(payload.data));
  if (payload.resume) {
    formData.append("resume", payload.resume);
  }
  payload.additionalFiles.forEach((file) => {
    formData.append("additionalFiles", file);
  });
  return apiClient<ApiResponse<User>>("/doctor/apply-as-doctor", {
    method: "POST",
    body: formData,
  });
}

export function verifyDoctorAccount(payload: VerifyOTPPayLoad) {
  return apiClient<ApiResponse<User>>("/doctor/apply-as-doctor/verify-email", {
    method: "POST",
    body: payload,
  });
}

export function getAllDoctor(params: DoctorParams) {
  return apiClient<ApiResponse<Doctor[]>>("/doctor/all-doctors", {
    params,
  });
}

export function approveDoctor(payload: ApproveDoctorPayload) {
  return apiClient<ApiResponse<Doctor>>("/doctor/approve-doctor", {
    method: "PATCH",
    body: payload,
  });
}

export function updateDoctorProfile(payload: UpdateDoctorProfilePayload) {
  const formData = new FormData();
  formData.append("data", JSON.stringify(payload.data));
  if (payload.profilePicture) {
    formData.append("profilePicture", payload.profilePicture);
  }
  return apiClient<ApiResponse<Doctor>>("/doctor/update-doctor-profile", {
    method: "PATCH",
    body: formData,
  });
}

export function getAllPublicDoctors(params: PublicDoctorParams) {
  return apiClient<ApiResponse<PublicDoctorProfile[]>>(
    "/doctor/public/doctors",
    {
      params,
    },
  );
}

export function getAvailableDoctorsToday(params: PublicDoctorParams) {
  return apiClient<ApiResponse<PublicDoctorProfile[]>>(
    "/doctor/public/doctors/available-today",
    {
      params,
    },
  );
}

export function getPublicDoctorProfile(doctorId: string) {
  return apiClient<ApiResponse<PublicDoctorProfile>>(
    `/doctor/public/doctors/${doctorId}`,
  );
}

export function getTodayScheduleByDoctor(params: {
  doctorId?: string;
  page?: number;
  limit?: number;
}) {
  return apiClient<ApiResponse<Schedule[]>>("/schedule/get-today-schedules", {
    params,
  });
}

import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  AuthTokensResponse,
  ForgotPasswordPayload,
  LoginPayLoad,
  PatientProfileSummary,
  RegisterPayLoad,
  ResetPasswordPayload,
  User,
  VerifyOTPPayLoad,
} from "@/types";

export function userRegister(payload: RegisterPayLoad) {
  return apiClient<ApiResponse<null>>("/auth/register", {
    method: "POST",
    body: payload,
  });
}

export function verifyOTP(payload: VerifyOTPPayLoad) {
  return apiClient<
    ApiResponse<
      AuthTokensResponse & {
        user: User;
        patient: PatientProfileSummary | null;
      }
    >
  >("/auth/verify-email", { method: "POST", body: payload });
}

export function userLogin(payload: LoginPayLoad) {
  return apiClient<ApiResponse<AuthTokensResponse>>("/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function userLogout() {
  return apiClient<ApiResponse<null>>("/auth/logout", { method: "POST" });
}

export function getMe() {
  return apiClient<ApiResponse<User>>("/auth/me", { method: "GET" });
}

export function googleOAuth(payload: { idToken: string }) {
  return apiClient<ApiResponse<AuthTokensResponse>>("/auth/google", {
    method: "POST",
    body: payload,
  });
}

export function forgotPassword(payload: ForgotPasswordPayload) {
  return apiClient<ApiResponse<null>>("/auth/forgot-password", {
    method: "POST",
    body: payload,
  });
}

export function resetPassword(payload: ResetPasswordPayload) {
  return apiClient<ApiResponse<null>>("/auth/reset-password", {
    method: "POST",
    body: payload,
  });
}

export function uploadProfileImage(file: File) {
  const formData = new FormData();
  formData.append("profileImage", file);
  return apiClient<ApiResponse<User>>("/user/profile-image", {
    method: "PATCH",
    body: formData,
  });
}

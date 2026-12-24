import {
  forgotPassword,
  getMe,
  googleOAuth,
  resetPassword,
  uploadProfileImage,
  userLogin,
  userLogout,
  userRegister,
  verifyOTP,
} from "@/api";
import { clearAuthTokens, setAuthTokens } from "@/lib/auth-token";
import type { ApiResponse, AuthTokensResponse, User } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function syncAuthenticatedSession(
  queryClient: ReturnType<typeof useQueryClient>,
  tokens?: Partial<AuthTokensResponse> | null,
) {
  if (tokens?.accessToken || tokens?.refreshToken) {
    setAuthTokens(tokens);
  }
  queryClient.invalidateQueries({ queryKey: ["user"] });
}

export const useRegister = () => {
  return useMutation({
    mutationFn: userRegister,
  });
};

export const useVerifyAccount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: verifyOTP,
    onSuccess: (res) => {
      syncAuthenticatedSession(queryClient, res?.data);
      if (res?.data?.user) {
        queryClient.setQueryData<ApiResponse<User>>(["user"], {
          ...res,
          data: {
            ...res.data.user,
            patient: res.data.patient ?? null,
          },
        });
      }
    },
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userLogin,
    onSuccess: async (res) => {
      syncAuthenticatedSession(queryClient, res?.data);
      try {
        await queryClient.fetchQuery({
          queryKey: ["user"],
          queryFn: getMe,
          staleTime: 0,
        });
      } catch {
        queryClient.invalidateQueries({ queryKey: ["user"] });
      }
    },
  });
};

export const useGoogleOAuth = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: googleOAuth,
    onSuccess: async (res) => {
      syncAuthenticatedSession(queryClient, res?.data);
      try {
        await queryClient.fetchQuery({
          queryKey: ["user"],
          queryFn: getMe,
          staleTime: 0,
        });
      } catch {
        queryClient.invalidateQueries({ queryKey: ["user"] });
      }
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userLogout,
    onSettled: () => {
      clearAuthTokens();
      queryClient.removeQueries({ queryKey: ["user"] });
      queryClient.removeQueries({ queryKey: ["appointments"] });
      queryClient.removeQueries({ queryKey: ["analytics"] });
      queryClient.removeQueries({ queryKey: ["payments"] });
      queryClient.removeQueries({ queryKey: ["schedules"] });
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPassword,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPassword,
  });
};

export const useUploadProfileImage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadProfileImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export const useMe = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: getMe,
    retry: false,
    staleTime: 1000 * 60,
  });
};

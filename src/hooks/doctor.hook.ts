import {
  applyAsDoctor,
  approveDoctor,
  getAllDoctor,
  getAllPublicDoctors,
  getAvailableDoctorsToday,
  getPublicDoctorProfile,
  getTodayScheduleByDoctor,
  updateDoctorProfile,
  verifyDoctorAccount,
} from "@/api/doctor.api";
import type { DoctorParams, PublicDoctorParams } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";

export function useApplyAsDoctor() {
  return useMutation({
    mutationFn: applyAsDoctor,
  });
}

export function useVerifyDoctorAccount() {
  return useMutation({
    mutationFn: verifyDoctorAccount,
  });
}

export function useGetALlDoctors(params: DoctorParams, enabled = true) {
  return useQuery({
    queryKey: ["doctors", params],
    queryFn: () => getAllDoctor(params),
    enabled,
  });
}

export function useGetAllPublicDoctors(
  params: PublicDoctorParams,
  enabled = true,
) {
  return useQuery({
    queryKey: ["doctors", "public", params],
    queryFn: () => getAllPublicDoctors(params),
    enabled,
  });
}

export function useGetAvailableDoctorsToday(
  params: PublicDoctorParams,
  enabled = true,
) {
  return useQuery({
    queryKey: ["doctors", "available-today", params],
    queryFn: () => getAvailableDoctorsToday(params),
    enabled,
  });
}

export function useSuspenseGetPublicDoctors(params: PublicDoctorParams) {
  return useSuspenseQuery({
    queryKey: ["doctors", "public", params],
    queryFn: () => getAllPublicDoctors(params),
  });
}

export function usePublicDoctorProfile(doctorId: string) {
  return useQuery({
    queryKey: ["doctors", "public", doctorId],
    queryFn: () => getPublicDoctorProfile(doctorId),
    enabled: !!doctorId,
  });
}

export function useSuspenseGetALlDoctors(params: DoctorParams) {
  return useSuspenseQuery({
    queryKey: ["doctors", params],
    queryFn: () => getAllDoctor(params),
  });
}

export function useApproveDoctor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: approveDoctor,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctors"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function useUpdateDoctorProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateDoctorProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      queryClient.invalidateQueries({ queryKey: ["doctors"] });
    },
  });
}

export function useGetTodayScheduleByDoctor(params: {
  doctorId?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["schedule", "today", params],
    queryFn: () => getTodayScheduleByDoctor(params),
    enabled: !!params.doctorId,
  });
}

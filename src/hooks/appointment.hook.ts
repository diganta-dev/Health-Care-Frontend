"use client";

import {
  bookAppointment,
  cancelAppointment,
  getAllAppointments,
  getAppointmentById,
  getDoctorAppointments,
  getMyAppointments,
  payAppointment,
  updateAppointmentStatus,
} from "@/api/appointment.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useBookAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bookAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function usePayAppointment() {
  return useMutation({
    mutationFn: payAppointment,
  });
}

export function useCancelAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cancelAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function useUpdateAppointmentStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      appointmentId,
      status,
    }: {
      appointmentId: string;
      status: "ONGOING" | "COMPLETED";
    }) => updateAppointmentStatus(appointmentId, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function useGetMyAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  return useQuery({
    queryKey: ["appointments", "my", params],
    queryFn: () => getMyAppointments(params),
  });
}

export function useGetDoctorAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  return useQuery({
    queryKey: ["appointments", "doctor", params],
    queryFn: () => getDoctorAppointments(params),
  });
}

export function useGetAllAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
  doctorEmail?: string;
  patientEmail?: string;
}) {
  return useQuery({
    queryKey: ["appointments", "all", params],
    queryFn: () => getAllAppointments(params),
  });
}

export function useGetAppointmentById(appointmentId: string) {
  return useQuery({
    queryKey: ["appointment", appointmentId],
    queryFn: () => getAppointmentById(appointmentId),
    enabled: !!appointmentId,
  });
}

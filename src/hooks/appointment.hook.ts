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
  uploadMedicalRecord,
} from "@/api/appointment.api";
import type { AppointmentParams } from "@/types";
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
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
      queryClient.invalidateQueries({ queryKey: ["schedule"] });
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

export function useUploadMedicalRecord() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      appointmentId,
      file,
    }: {
      appointmentId: string;
      file: File;
    }) => uploadMedicalRecord(appointmentId, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      queryClient.invalidateQueries({ queryKey: ["appointment"] });
    },
  });
}

export function useGetMyAppointments(params?: AppointmentParams) {
  return useQuery({
    queryKey: ["appointments", "my", params],
    queryFn: () => getMyAppointments(params),
  });
}

export function useGetDoctorAppointments(params?: AppointmentParams) {
  return useQuery({
    queryKey: ["appointments", "doctor", params],
    queryFn: () => getDoctorAppointments(params),
  });
}

export function useGetAllAppointments(params?: AppointmentParams) {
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

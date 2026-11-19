"use client";

import {
  getAdminAnalytics,
  getDoctorAnalytics,
  getPatientAnalytics,
} from "@/api/analytics.api";
import { useQuery } from "@tanstack/react-query";

export function useAdminAnalytics() {
  return useQuery({
    queryKey: ["analytics", "admin"],
    queryFn: () => getAdminAnalytics(),
    staleTime: 1000 * 60 * 2, // 2 minutes
    retry: 1,
  });
}

export function useDoctorAnalytics() {
  return useQuery({
    queryKey: ["analytics", "doctor"],
    queryFn: () => getDoctorAnalytics(),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
}

export function usePatientAnalytics() {
  return useQuery({
    queryKey: ["analytics", "patient"],
    queryFn: () => getPatientAnalytics(),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
}

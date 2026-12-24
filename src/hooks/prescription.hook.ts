"use client";

import {
  createPrescription,
  getSinglePrescription,
} from "@/api/prescription.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCreatePrescription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPrescription,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      queryClient.invalidateQueries({ queryKey: ["prescription"] });
    },
  });
}

export function useGetSinglePrescription(appointmentId: string) {
  return useQuery({
    queryKey: ["prescription", appointmentId],
    queryFn: () => getSinglePrescription(appointmentId),
    enabled: !!appointmentId,
  });
}

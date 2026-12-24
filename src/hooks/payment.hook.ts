"use client";

import {
  downloadInvoicePdf,
  getAllPayments,
  getMyPayments,
  getSinglePayment,
} from "@/api/payment.api";
import type { PaymentParams } from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useGetMyPayments(params?: PaymentParams, enabled = true) {
  return useQuery({
    queryKey: ["payments", "my", params],
    queryFn: () => getMyPayments(params),
    enabled,
  });
}

export function useGetAllPayments(params?: PaymentParams, enabled = true) {
  return useQuery({
    queryKey: ["payments", "all", params],
    queryFn: () => getAllPayments(params),
    enabled,
  });
}

export function useGetSinglePayment(paymentId: string) {
  return useQuery({
    queryKey: ["payments", paymentId],
    queryFn: () => getSinglePayment(paymentId),
    enabled: !!paymentId,
  });
}

export function useDownloadInvoicePdf() {
  return useMutation({
    mutationFn: (paymentId: string) => downloadInvoicePdf(paymentId),
  });
}

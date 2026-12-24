"use client";

import {
  downloadInvoicePdf,
  getAllPayments,
  getMyPayments,
  getSinglePayment,
} from "@/api/payment.api";
import type { PaymentParams } from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useGetMyPayments(params?: PaymentParams) {
  return useQuery({
    queryKey: ["payments", "my", params],
    queryFn: () => getMyPayments(params),
  });
}

export function useGetAllPayments(params?: PaymentParams) {
  return useQuery({
    queryKey: ["payments", "all", params],
    queryFn: () => getAllPayments(params),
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

import apiClient, { fetchAuthorizedBlob } from "@/lib/apiClient";
import type { ApiResponse, PaymentParams, PaymentRecord } from "@/types";

export function getMyPayments(params?: PaymentParams) {
  return apiClient<ApiResponse<PaymentRecord[]>>("/payment/my-payments", {
    params,
  });
}

export function getAllPayments(params?: PaymentParams) {
  return apiClient<ApiResponse<PaymentRecord[]>>("/payment/", {
    params,
  });
}

export function getSinglePayment(paymentId: string) {
  return apiClient<ApiResponse<PaymentRecord>>(`/payment/${paymentId}`);
}

export async function downloadInvoicePdf(paymentId: string) {
  const { blob, filename } = await fetchAuthorizedBlob(
    `/payment/${paymentId}/invoice`,
  );
  const objectUrl = window.URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = filename || `invoice-${paymentId}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(objectUrl);
  return anchor.download;
}

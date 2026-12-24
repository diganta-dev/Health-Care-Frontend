import type { AppointmentDoctor, AppointmentPatient, PaymentStatus } from "./appointment.type";

export interface PaymentRecord {
  id: string;
  status: PaymentStatus;
  amount: number | string;
  currency: string;
  paymentGateway: string;
  merchantInvoiceNumber: string;
  bkashPaymentId?: string | null;
  bkashTrxId?: string | null;
  payerReference?: string | null;
  paidAt?: string | null;
  refundTrxId?: string | null;
  refundAmount?: number | string | null;
  refundReason?: string | null;
  refundedAt?: string | null;
  appointmentId: string;
  createdAt: string;
  updatedAt: string;
  appointment?: {
    id: string;
    doctor?: AppointmentDoctor;
    patient?: AppointmentPatient;
  };
}

export interface PaymentParams {
  status?: PaymentStatus;
  email?: string;
  page?: number;
  limit?: number;
}

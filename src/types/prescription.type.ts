import type { Appointment } from "./appointment.type";

export interface PrescriptionMedicine {
  name: string;
  dosage: string;
  duration: string;
  instructions?: string;
}

export interface CreatePrescriptionPayload {
  appointmentId: string;
  findings: string;
  medicines: PrescriptionMedicine[];
}

export interface PrescriptionResponse {
  appointment: Appointment;
  prescriptionUrl: string;
}

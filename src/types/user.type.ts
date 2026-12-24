export type UserRole = "SUPER_ADMIN" | "ADMIN" | "DOCTOR" | "PATIENT";

export type UserStatus = "ACTIVE" | "BLOCKED" | "DELETED";

export interface PatientProfileSummary {
  id: string;
  name: string;
  email: string;
  contactNumber?: string | null;
  address?: string | null;
}

export interface DoctorProfileSummary {
  id: string;
  name: string;
  email: string;
  address?: string | null;
  specialization: string;
  licenseNumber: string;
  qualifications: string;
  experienceYears: number;
  bio?: string | null;
  consultationFee?: number | string | null;
  contactNumber?: string | null;
  verificationStatus: "PENDING" | "APPROVED" | "REJECTED";
  rejectionReason?: string | null;
  resume?: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  googleId: null | string;
  provider?: string;
  authProvider?: string;
  emailVerified: boolean;
  role: UserRole;
  status: UserStatus;
  needPasswordChange: boolean;
  imageUrl: null | string;
  imagePublicId: null | string;
  isDeleted: boolean;
  deletedAt: null | string;
  createdAt: string;
  updatedAt: string;
  patient?: PatientProfileSummary | null;
  doctors?: DoctorProfileSummary | null;
}

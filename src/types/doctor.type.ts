import type { User } from "./user.type";

export interface DoctorApplicationData {
  user: {
    name: string;
    email: string;
  };
  doctor: {
    specialization: string;
    licenseNumber: string;
    qualifications: string;
    experienceYears: number;
    contactNumber: string;
    address: string;
    consultationFee: number | undefined;
    bio: string;
  };
}

export interface DoctorApplicationPayload {
  resume: File;
  additionalFiles: File[];
  data: DoctorApplicationData;
}

export interface UpdateDoctorProfilePayload {
  data: {
    user?: {
      name?: string;
      email?: string;
    };
    doctor?: {
      address?: string;
      experienceYears?: number;
      licenseNumber?: string;
      qualifications?: string;
      specialization?: string;
      bio?: string;
      consultationFee?: number;
      contactNumber?: string;
    };
  };
  profilePicture?: File | null;
}

export type DoctorVerificationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface Doctor {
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
  verificationStatus: DoctorVerificationStatus;
  rejectionReason?: string | null;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  resume?: string | null;
  additionalFiles?: { url: string; publicId: string }[] | null;
  isDeleted: boolean;
  deletedAt?: null | string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user: User;
}

export interface DoctorParams {
  verificationStatus?: DoctorVerificationStatus;
  page?: number;
  limit?: number;
  searchTerm?: string;
  sortOrder?: "desc" | "asc";
}

export interface ApproveDoctorPayload {
  doctorId: string;
  verificationStatus: "APPROVED" | "REJECTED";
  rejectionReason?: string;
}

export interface PublicDoctorScheduleSummary {
  id: string;
  startDateTime: string;
  endDateTime: string;
  availableSlots: number;
  totalSlots: number;
}

export interface PublicDoctorProfile {
  id: string;
  name: string;
  email?: string;
  specialization: string;
  licenseNumber?: string;
  qualifications: string;
  experienceYears: number;
  address?: string | null;
  contactNumber?: string | null;
  bio?: string | null;
  consultationFee?: number | string | null;
  createdAt: string;
  user?: {
    imageUrl?: string | null;
    status?: string;
  };
  schedules?: PublicDoctorScheduleSummary[];
}

export interface PublicDoctorParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  specialization?: string;
  address?: string;
  qualifications?: string;
  experienceYears?: number;
  minConsultationFee?: number;
  maxConsultationFee?: number;
  sortBy?: string;
  sortOrder?: "desc" | "asc";
}

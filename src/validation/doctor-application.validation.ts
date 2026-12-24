import z from "zod";

export const MAX_FILE_SIZE = 10;

export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE * 1024 * 1024;

export const MAX_ADDITIONAL_FILES = 5;

export const MAX_BIO_LENGTH = 1000;

export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
];

export function isAcceptedFileSize(fileSize: number) {
  return fileSize <= MAX_FILE_SIZE_BYTES;
}

export function isAcceptedFileType(fileType: string) {
  return ACCEPTED_FILE_TYPES.includes(fileType);
}

export const getCustomFileSchema = <T>(message: string) =>
  z.custom<T>(
    (value) =>
      value === null ||
      (value instanceof File &&
        isAcceptedFileSize(value.size) &&
        isAcceptedFileType(value.type)),
    {
      message: message,
    },
  );

export const doctorApplicationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters long")
    .max(100, "Full name must not exceed 100 characters"),
  email: z.email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(5, "Contact number is invalid")
    .max(25, "Contact number must not exceed 25 characters"),
  address: z.string().trim().max(255, "Address must not exceed 255 characters"),
  specialization: z
    .string()
    .trim()
    .min(2, "Specialization is required")
    .max(100, "Specialization must not exceed 100 characters"),
  licenseNumber: z
    .string()
    .trim()
    .min(3, "License number is required")
    .max(50, "License number must not exceed 50 characters"),
  qualifications: z
    .string()
    .trim()
    .min(2, "Qualifications are required")
    .max(200, "Qualifications must not exceed 200 characters"),
  experienceYears: z
    .string()
    .trim()
    .refine((value) => /^\d+$/.test(value), {
      message: "Years of experience must be a whole number",
    })
    .refine((value) => Number(value) >= 0 && Number(value) <= 70, {
      message: "Years of experience must be between 0 and 70",
    }),
  consultationFee: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        (/^\d+(\.\d{1,2})?$/.test(value) && Number(value) > 0),
      {
        message: "Consultation fee must be greater than 0 (max 2 decimals)",
      },
    ),
  bio: z
    .string()
    .trim()
    .max(MAX_BIO_LENGTH, `Bio cannot exceed ${MAX_BIO_LENGTH} characters`),
  resume: getCustomFileSchema<File | null>(
    `Resume must be a PDF, JPG, PNG, or WEBP file under ${MAX_FILE_SIZE}MB`,
  ).refine((value) => value instanceof File, {
    message: "A resume or CV file is required",
  }),
  additionalFiles: z
    .array(z.custom<File>((value) => value instanceof File))
    .max(
      MAX_ADDITIONAL_FILES,
      `You can attach at most ${MAX_ADDITIONAL_FILES} supporting documents`,
    )
    .refine(
      (files) =>
        files.every(
          (file) =>
            isAcceptedFileSize(file.size) && isAcceptedFileType(file.type),
        ),
      {
        message: `Each file must be a PDF, JPG, PNG, or WEBP file under ${MAX_FILE_SIZE}MB`,
      },
    ),
});

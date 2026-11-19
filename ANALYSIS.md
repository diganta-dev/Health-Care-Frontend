# Healthcare Management System — Full Architecture Analysis & Redesign Blueprint

## 1. Executive Summary

This document provides a comprehensive technical audit of the **PH Healthcare Management System** (Frontend & Backend). It maps the entire architectural boundary, API specifications, database schema, authentication & authorization model, current bottlenecks, and the design implementation strategy for the **Premium Skeuomorphism Design System**.

---

## 2. System Architecture Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                   Next.js 16.3.5 Frontend                        │
│   (React 19.2, Tailwind CSS v4, TanStack Query v5, Base UI)     │
└───────────────┬──────────────────────────────────▲───────────────┘
                │ REST (JSON / Multipart)          │ Cookie / JWT
                ▼                                  │
┌──────────────────────────────────────────────────┴───────────────┐
│                   Express.js 5.2.1 Backend                       │
│    (TypeScript, Prisma ORM, JWT, Bcrypt, Multer, Nodemailer)     │
└───────────────┬─────────────────┬────────────────▲───────────────┘
                │                 │                │
                ▼                 ▼                ▼
     ┌────────────────────┐ ┌───────────┐ ┌────────────────┐
     │  PostgreSQL (Neon) │ │   Redis   │ │ bKash Payment  │
     │  (Prisma Models)   │ │  (OTP/    │ │    Gateway     │
     │                    │ │  Tokens)  │ │   Tokenized    │
     └────────────────────┘ └───────────┘ └────────────────┘
```

---

## 3. Backend Architecture & API Specifications

### 3.1 Database Models (Prisma / PostgreSQL)

| Model | Key Fields | Relationships | Notes |
| :--- | :--- | :--- | :--- |
| **User** | `id`, `name`, `email`, `password`, `googleId`, `role`, `status`, `imageUrl` | Has 1 `Patient` or 1 `Doctor` | Roles: `SUPER_ADMIN`, `ADMIN`, `DOCTOR`, `PATIENT`. Statuses: `ACTIVE`, `BLOCKED`, `DELETED`. |
| **Patient** | `id`, `name`, `email`, `contactNumber`, `address`, `userId` | Belongs to `User`, has many `Appointment` | Patient profile auto-created on registration verification. |
| **Doctor** | `id`, `name`, `email`, `specialization`, `licenseNumber`, `qualifications`, `experienceYears`, `consultationFee`, `verificationStatus`, `resume`, `additionalFiles` | Belongs to `User`, has many `schedule`, has many `Appointment` | Verification statuses: `PENDING`, `APPROVED`, `REJECTED`. Review details stored on approval. |
| **Schedule** | `id`, `startDateTime`, `endDateTime`, `totalSlots`, `availableSlots`, `meetingLink`, `status`, `doctorId` | Belongs to `Doctor`, has many `Appointment` | Status: `DRAFT`, `PUBLISHED`. Doctors create time windows for bookings. |
| **Appointment** | `id`, `status`, `joiningTime`, `serialNumber`, `recordUrl`, `prescriptionUrl`, `patientId`, `doctorId`, `scheduleId` | Belongs to `Patient`, `Doctor`, `Schedule`; has 1 `Payment` | Statuses: `PENDING`, `CONFIRMED`, `CANCELLED`, `ONGOING`, `COMPLETED`. |
| **Payment** | `id`, `status`, `amount`, `currency` (BDT), `paymentGateway` (bKash), `merchantInvoiceNumber`, `bkashPaymentId`, `bkashTrxId` | Belongs to `Appointment` | Statuses: `UNPAID`, `PAID`, `COMPLETED`, `FAILED`, `REFUNDED`, `CANCELLED`. |

### 3.2 Authentication & Authorization Architecture
- **Tokens**: HttpOnly Cookies (`accessToken`, `refreshToken`) signed with JWT.
- **Roles**: `PATIENT`, `DOCTOR`, `ADMIN`, `SUPER_ADMIN`.
- **Registration**: Two-step OTP verification flow:
  1. `POST /api/v1/auth/register` creates OTP & stores temporary payload in Redis (`user-register-otp`).
  2. `POST /api/v1/auth/verify-email` verifies OTP, creates PostgreSQL `User` & `Patient` records.
- **Doctor Onboarding**:
  1. `POST /api/v1/doctor/apply-as-doctor` uploads resume & documents to Cloudinary, stores pending doctor in database with status `PENDING`.
  2. `POST /api/v1/doctor/apply-as-doctor/verify-email` verifies email via OTP.
  3. Admin reviews at `PATCH /api/v1/doctor/approve-doctor` (`APPROVED` or `REJECTED`).
- **Google OAuth**: `POST /api/v1/auth/google` verifies Google ID token via `google-auth-library` and issues JWT session.

### 3.3 Complete Backend Endpoint Inventory

| Module | Method | Path | Auth / Role | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | POST | `/auth/register` | Public | Initiates patient registration + OTP |
| **Auth** | POST | `/auth/verify-email` | Public | Completes patient registration with OTP |
| **Auth** | POST | `/auth/login` | Public | Authenticates credentials, sets cookies |
| **Auth** | GET | `/auth/me` | All Authenticated | Retrieves current authenticated session user |
| **Auth** | POST | `/auth/refresh-token` | Public | Refreshes access token via refreshToken cookie |
| **Auth** | POST | `/auth/google` | Public | Google ID Token authentication |
| **Auth** | POST | `/auth/logout` | All Authenticated | Clears auth cookies |
| **Analytics** | GET | `/analytics/patient-analytics` | `PATIENT` | Returns appointments count, spent, upcoming |
| **Analytics** | GET | `/analytics/doctor-analytics` | `DOCTOR` | Returns schedules, appointments, doctor earnings |
| **Analytics** | GET | `/analytics/admin-analytics` | `ADMIN`, `SUPER_ADMIN` | Returns total doctors, patients, revenue, status counts |
| **Doctor** | GET | `/doctor/public/doctors` | Public | Paginated, searchable, filtered approved doctors |
| **Doctor** | GET | `/doctor/public/doctors/available-today` | Public | Doctors with available slots today |
| **Doctor** | GET | `/doctor/public/doctors/:doctorId` | Public | Detailed doctor profile |
| **Doctor** | POST | `/doctor/apply-as-doctor` | Public (Multipart) | Doctor job application with resume upload |
| **Doctor** | POST | `/doctor/apply-as-doctor/verify-email` | Public | OTP verification for doctor application |
| **Doctor** | GET | `/doctor/all-doctors` | `ADMIN`, `SUPER_ADMIN` | All doctors list for administration |
| **Doctor** | PATCH | `/doctor/approve-doctor` | `ADMIN`, `SUPER_ADMIN` | Approves or rejects doctor application |
| **Doctor** | PATCH | `/doctor/update-doctor-profile`| `DOCTOR` | Updates bio, fees, profile picture |
| **Schedule** | POST | `/schedule/create-schedule` | `DOCTOR`, `ADMIN` | Creates new doctor schedule slots |
| **Schedule** | GET | `/schedule/get-schedule` | `DOCTOR`, `ADMIN` | Doctor's own schedules list |
| **Schedule** | GET | `/schedule/get-all-schedules` | `ADMIN` | Admin view of all schedules |
| **Schedule** | GET | `/schedule/get-today-schedules`| `PATIENT`, `DOCTOR`, `ADMIN` | Fetch today's slots by `doctorId` |
| **Schedule** | PATCH | `/schedule/publish-schedule/:id`| `DOCTOR`, `ADMIN` | Publishes draft schedule |
| **Schedule** | DELETE | `/schedule/delete-schedule/:id` | `DOCTOR`, `ADMIN` | Soft deletes schedule |
| **Appointment**| POST | `/appointment/book-appointment` | `PATIENT` | Books schedule slot, creates bKash payment URL |
| **Appointment**| POST | `/appointment/pay-appointment` | `PATIENT` | Generates bKash payment for pending appointment |
| **Appointment**| POST | `/appointment/cancel-appointment`| `PATIENT` | Cancels appointment |
| **Appointment**| GET | `/appointment/my-appointments` | `PATIENT` | Paginated patient appointments |
| **Appointment**| GET | `/appointment/doctor-appointments`| `DOCTOR` | Paginated doctor appointments |
| **Appointment**| GET | `/appointment/all-appointments` | `ADMIN` | Paginated admin appointments |
| **Appointment**| PATCH | `/appointment/update-appointment-status/:appointmentId` | `DOCTOR` | Update to ONGOING / COMPLETED |
| **Payment** | GET | `/payment/my-payment/:paymentId`| `PATIENT`, `ADMIN` | Patient payment receipt |
| **Payment** | GET | `/payment/` | `ADMIN`, `SUPER_ADMIN` | All system payments list |
| **Prescription**| POST | `/prescription/` | `DOCTOR` | Creates prescription PDF |
| **Prescription**| GET | `/prescription/:appointmentId` | All Participants | Gets appointment prescription |

---

## 4. Frontend Route Inventory & Status Analysis

| Route | Type | Current Status | Redesign Plan |
| :--- | :--- | :--- | :--- |
| `/` | Public Marketing | Stub (`<div>HomePage</div>`) | **Full Hero, Service Highlights, Stats, Top Specialists, Trust Metrics, Interactive CTA** |
| `/about-us` | Public Marketing | Stub (`<div>AboutPage</div>`) | **Hospital History, Values, Accreditation, Clinical Leadership, Interactive FAQ** |
| `/doctors` | Public Directory | Basic list, limited filters | **Tactile Search, Specialization Filter Pills, Range Sliders, Rich Doctor Cards, Live Availability Badges** |
| `/doctors/[id]` | Public Detail | Basic layout, raw text | **Physician Profile, Qualifications, Consultation Fee, Interactive Time-slot Booking with bKash Checkout** |
| `/login` | Authentication | Functional but plain | **Tactile Neumorphic/Skeuomorphic Card, Recessed Inputs, Google SSO, Remember Me, Forgot Password** |
| `/register` | Authentication | Functional but plain | **Patient Onboarding, Inset Inputs, Password Strength Indicator, Google SSO** |
| `/register/verify-account` | Authentication | Basic OTP input | **Raised Tactile OTP Slots, Countdown Timer, Resend Action, Visual Verification Success** |
| `/apply` | Doctor Career | Multi-field form | **Professional Medical Board Application, Inset Form Controls, Document Dropzone, Real-time Validation** |
| `/apply/verify-account` | Doctor Career | Basic OTP input | **Doctor Verification OTP with Status Notification** |
| `/dashboard` | Patient Dashboard | Stub (`<div>Patient Page</div>`) | **Live Patient Analytics (Appointments, Spent, Upcoming), Quick Booking Action, Recent Appointments** |
| `/dashboard/my-appointments`| Patient Dashboard | Basic unstyled list | **Tabbed Status Filters (All, Upcoming, Completed, Cancelled), Join Video Call Button, bKash Pay Now, Status Badges** |
| `/doctor` | Doctor Dashboard | Stub (`<div>Doctor Page</div>`) | **Doctor Analytics (Earnings, Appointments, Published Schedules), Schedule Quick Actions, Today's Consultations** |
| `/doctor/schedules` | Doctor Dashboard | Basic table | **Tactile Schedule Grid, Status Switcher (Draft/Published), Slot Counter, Create Schedule Modal** |
| `/admin` | Admin Dashboard | Stub (`<div>Admin Dashboard</div>`) | **Executive KPI Cards (Revenue, Patients, Doctors, Approvals), System Analytics, Application Breakdown** |
| `/admin/approve-doctor` | Admin Dashboard | Functional table & sheet | **Tactile Medical Application Review, Document Verification Drawer, Approval/Rejection with Reason** |

---

## 5. Premium Skeuomorphism Design System Specification

### 5.1 Lighting & Shadow Matrix
Skeuomorphism in this system is modern, clean, physical, and tactile—avoiding the glossy/cluttered extremes of 2010.

- **Primary Light Source**: Top-left ambient lighting (`angle: 145deg`, `elevation: 45deg`).
- **Tactile Raised Elements (Cards, Buttons, Badges)**:
  - Top highlight: `1px solid rgba(255, 255, 255, 0.85)`
  - Soft ambient shadow: `0 4px 12px -2px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)`
  - Bottom bevel: `1px solid rgba(15, 23, 42, 0.08)`
- **Recessed / Inset Elements (Inputs, Search Bars, Table Containers)**:
  - Inner shadow: `inset 0 2px 4px 0 rgba(15, 23, 42, 0.06), inset 0 1px 2px 0 rgba(15, 23, 42, 0.04)`
  - Recessed border: `border: 1px solid rgba(15, 23, 42, 0.12)`
  - Active/Focus: `inset 0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 0 0 3px rgba(37, 99, 235, 0.18)`
- **Pressed Button State**:
  - `transform: translateY(1px)`
  - `box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.15)`

### 5.2 Color Tokens & Mapping

| Role | Name | Hex / CSS Value | Application |
| :--- | :--- | :--- | :--- |
| **Primary** | Medical Blue | `#1e40af` (Hover `#1d4ed8`, Deep `#172554`) | Primary CTA buttons, active sidebar links, brand marks |
| **Secondary** | Soft Teal | `#0d9488` (Hover `#0f766e`, Light `#ccfbf1`) | Verified badges, clinical tags, appointment slots |
| **Background**| Warm Off-White| `#f8fafc` / `#f1f5f9` gradient | Main application body and dashboard canvas |
| **Surface** | Soft Ivory / Card| `#ffffff` with subtle top highlight | Tactile card panels, sheets, modals, table headers |
| **Accent** | Calm Mint | `#10b981` (Soft `#d1fae5`) | Success status, confirmed bookings, live consultation indicator |
| **Text Primary**| Deep Navy/Charcoal| `#0f172a` | Headers, titles, primary labels |
| **Text Secondary**| Slate Muted | `#475569` | Descriptions, metadata, timestamps |
| **Warning** | Muted Amber | `#d97706` (Bg `#fef3c7`) | Pending approval, unverified statuses |
| **Error** | Soft Red | `#dc2626` (Bg `#fee2e2`) | Cancelled appointments, form errors |

---

## 6. Identified Frontend Architectural Deficits & Remediation

1. **Dashboard Overview Stubs**:
   - `/admin`, `/doctor`, `/dashboard` were one-line placeholders.
   - **Remediation**: Build full-featured KPI dashboards backed by the real `/analytics/*` endpoints.
2. **Missing Analytics API & Hooks in Frontend**:
   - Backend has `/analytics/admin-analytics`, `/doctor-analytics`, `/patient-analytics`, but frontend lacked API client functions and hooks.
   - **Remediation**: Create `analytics.api.ts` and `useAnalytics` hooks for each role with query caching and error boundaries.
3. **Empty Marketing Pages**:
   - `/` (Home), `/about-us` had no design or content.
   - **Remediation**: Develop a flagship homepage and about page using the skeuomorphic design system.
4. **Header and Navigation**:
   - Lacked responsive mobile sheet, user avatar menu, active link styling, and dashboard quick access.
   - **Remediation**: Re-engineer header and sidebar with tactile buttons, user dropdown, role badges, and mobile drawer.
5. **Dashboard Sidebar**:
   - Missing icons, active tactile indicators, user profile widget, and collapsible support.
   - **Remediation**: Implement a skeuomorphic sidebar with icons, role indicators, and profile footer.
6. **Appointment Actions**:
   - Patients couldn't trigger `cancelAppointment` or `payAppointment` from `/dashboard/my-appointments`.
   - **Remediation**: Add interactive action buttons (Pay with bKash, Join Call, Cancel Appointment) hooked to real mutations.

---

## 7. Implementation Roadmap

1. **Phase 1: Design Tokens & Base Skeuomorphic Styles**:
   - Update `globals.css` with skeuomorphic utility classes (`shadow-skeuo-sm`, `shadow-skeuo-card`, `shadow-skeuo-button`, `shadow-skeuo-inset`, tactile borders, gradient backings).
   - Refine base UI components (`button`, `card`, `input`, `badge`, `tabs`, `table`).
2. **Phase 2: API & Hooks Expansion**:
   - Add `src/api/analytics.api.ts` and export all APIs in `src/api/index.ts`.
   - Add `src/hooks/analytics.hook.ts` and appointment action hooks.
3. **Phase 3: Public & Marketing Pages Redesign**:
   - Header & Footer.
   - Flagship Home Page (`/`).
   - About Us Page (`/about-us`).
   - Doctors Directory (`/doctors`) & Doctor Profile (`/doctors/[id]`).
   - Authentication Pages (`/login`, `/register`, `/register/verify-account`, `/apply`).
4. **Phase 4: Dashboard Shell & Sidebar System**:
   - Redesign `DashboardShell`, `DashboardSidebar`, and dashboard headers with breadcrumbs and tactile controls.
5. **Phase 5: Role Dashboards Redesign**:
   - Patient Dashboard (`/dashboard`, `/dashboard/my-appointments`).
   - Doctor Dashboard (`/doctor`, `/doctor/schedules`).
   - Admin Dashboard (`/admin`, `/admin/approve-doctor`).
6. **Phase 6: Verification & Polish**:
   - Run type checks (`tsc --noEmit`), lint checks, and Next.js build verification.
   - Document all changes in `REDESIGN_SUMMARY.md`.


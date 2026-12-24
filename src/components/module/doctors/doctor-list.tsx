"use client";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useGetAllPublicDoctors,
  useGetAvailableDoctorsToday,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { PublicDoctorParams } from "@/types";
import {
  BriefcaseBusiness,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";

const SPECIALIZATIONS = [
  "All",
  "General Medicine",
  "Cardiology",
  "Pediatrics",
  "Neurology",
  "Dermatology",
  "Orthopedics",
];

export default function PublicDoctorList() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("searchTerm") || "";

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedSpecialization, setSelectedSpecialization] = useState("All");
  const [availableTodayOnly, setAvailableTodayOnly] = useState(false);
  const [page, setPage] = useState(1);

  const deferredSearch = useDeferredValue(searchTerm);

  const queryParams: PublicDoctorParams = {
    page,
    limit: 12,
    searchTerm: deferredSearch.trim() || undefined,
    specialization:
      selectedSpecialization !== "All" ? selectedSpecialization : undefined,
  };

  const allQuery = useGetAllPublicDoctors(queryParams, !availableTodayOnly);
  const todayQuery = useGetAvailableDoctorsToday(
    queryParams,
    availableTodayOnly,
  );

  const activeQuery = availableTodayOnly ? todayQuery : allQuery;
  const { data, isLoading, isError, error, refetch } = activeQuery;

  const doctors = Array.isArray(data?.data) ? data.data : [];
  const meta = data?.meta;
  const totalPages = meta?.totalPages ?? 1;

  const handleSpecializationChange = (spec: string) => {
    setSelectedSpecialization(spec);
    setPage(1);
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-4 sm:p-6 shadow-skeuo">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Tactile Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by physician name, degree, or specialty..."
                className="h-11 w-full rounded-xl border border-slate-300/80 bg-gradient-to-b from-slate-100/60 to-white pl-10 pr-4 text-sm text-slate-900 shadow-skeuo-inset transition-all outline-none placeholder:text-slate-400 focus-visible:border-blue-600 focus-visible:ring-3 focus-visible:ring-blue-500/20"
              />
            </div>

            <Button
              type="button"
              variant={availableTodayOnly ? "secondary" : "outline"}
              className="h-11 shrink-0"
              onClick={() => {
                setAvailableTodayOnly((prev) => !prev);
                setPage(1);
              }}
            >
              <CalendarCheck className="size-4" />
              <span>Available Today</span>
            </Button>
          </div>

          {/* Specialization Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-slate-500 shrink-0 uppercase tracking-wider mr-1">
              Filter:
            </span>
            {SPECIALIZATIONS.map((spec) => {
              const isSelected = selectedSpecialization === spec;
              return (
                <button
                  key={spec}
                  type="button"
                  onClick={() => handleSpecializationChange(spec)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? "border border-blue-600 bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-skeuo-btn-primary"
                      : "border border-slate-300/80 bg-white text-slate-700 shadow-skeuo-sm hover:bg-slate-50"
                  }`}
                >
                  {spec}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-skeuo-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <Skeleton className="size-14 rounded-2xl" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
              <Skeleton className="h-12 w-full rounded-xl" />
              <div className="flex justify-between">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
              </div>
              <Skeleton className="h-10 w-full rounded-xl" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!isLoading && isError && (
        <ErrorState
          title="Could Not Load Doctors"
          message={getApiErrorMessage(
            error,
            "Unable to connect to the healthcare backend service.",
          )}
          onRetry={() => refetch()}
        />
      )}

      {/* Empty State */}
      {!isLoading && !isError && doctors.length === 0 && (
        <EmptyState
          icon={Stethoscope}
          title="No Doctors Found"
          description={
            availableTodayOnly
              ? "No physicians currently have open slots remaining today. Try turning off the Available Today filter."
              : "We couldn't find any verified specialists matching your criteria. Try adjusting your search keywords or specialty filter."
          }
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchTerm("");
            setSelectedSpecialization("All");
            setAvailableTodayOnly(false);
            setPage(1);
          }}
        />
      )}

      {/* Doctors Grid */}
      {!isLoading && !isError && doctors.length > 0 && (
        <div className="space-y-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => {
              const initials = doctor.name
                ? doctor.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()
                : "DR";
              const todaySlotCount = doctor.schedules?.length ?? 0;

              return (
                <div
                  key={doctor.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/70 p-6 shadow-skeuo transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-skeuo-md"
                >
                  <div className="space-y-4">
                    {/* Header: Avatar, Name, BMDC badge */}
                    <div className="flex items-start gap-3.5">
                      {doctor.user?.imageUrl ? (
                        <img
                          src={doctor.user.imageUrl}
                          alt={doctor.name}
                          className="size-14 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-skeuo-sm"
                        />
                      ) : (
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-600 to-blue-700 text-lg font-black text-white shadow-skeuo-btn-primary">
                          {initials}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-bold text-slate-900 truncate">
                          {doctor.name}
                        </h3>
                        <p className="flex items-center gap-1 text-xs font-semibold text-teal-700">
                          <Stethoscope className="size-3 shrink-0" />
                          <span className="truncate">
                            {doctor.specialization}
                          </span>
                        </p>
                        <div className="mt-1 flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                          <ShieldCheck className="size-3 text-emerald-600 shrink-0" />
                          <span>BMDC Verified</span>
                        </div>
                      </div>
                    </div>

                    {/* Qualifications & Experience details */}
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs text-slate-600 space-y-1.5 shadow-skeuo-inset-sm">
                      <p className="flex items-center gap-1.5 truncate">
                        <GraduationCap className="size-3.5 text-slate-400 shrink-0" />
                        <span className="truncate font-medium">
                          {doctor.qualifications}
                        </span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <BriefcaseBusiness className="size-3.5 text-slate-400 shrink-0" />
                        <span>
                          {doctor.experienceYears}{" "}
                          {doctor.experienceYears === 1 ? "year" : "years"}{" "}
                          clinical experience
                        </span>
                      </p>
                    </div>

                    {/* Fee and Consultation details */}
                    <div className="flex items-center justify-between border-t border-slate-200/60 pt-3 text-xs">
                      <div className="space-y-0.5">
                        <span className="text-[10px] uppercase font-bold text-slate-400">
                          Consultation Fee
                        </span>
                        <p className="text-sm font-black text-slate-900">
                          {doctor.consultationFee
                            ? `৳${doctor.consultationFee}`
                            : "Not set"}
                        </p>
                      </div>
                      {availableTodayOnly || todaySlotCount > 0 ? (
                        <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold text-teal-700 shadow-skeuo-sm">
                          {todaySlotCount > 0
                            ? `${todaySlotCount} Slot${todaySlotCount > 1 ? "s" : ""} Today`
                            : "Available Today"}
                        </span>
                      ) : (
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                          View Availability
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-3">
                    <Link href={`/doctors/${doctor.id}`} className="block">
                      <Button variant="default" className="w-full">
                        <span>View Profile & Book Slot</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="size-4" />
                Previous
              </Button>
              <span className="text-xs font-bold text-slate-700">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  CreateSchedulePayload,
  Schedule,
  ScheduleParams,
  UpdateSchedulePayload,
} from "@/types";

export function createSchedule(payload: CreateSchedulePayload) {
  return apiClient<ApiResponse<Schedule>>("/schedule/create-schedule", {
    method: "POST",
    body: payload,
  });
}

export function getMySchedules(params: ScheduleParams) {
  return apiClient<ApiResponse<Schedule[]>>("/schedule/get-schedule", {
    params,
  });
}

export function getAllSchedules(params: ScheduleParams) {
  return apiClient<ApiResponse<Schedule[]>>("/schedule/get-all-schedules", {
    params,
  });
}

export function getScheduleById(scheduleId: string) {
  return apiClient<ApiResponse<Schedule>>(
    `/schedule/get-schedule/${scheduleId}`,
  );
}

export function updateSchedule(
  scheduleId: string,
  payload: UpdateSchedulePayload,
) {
  return apiClient<ApiResponse<Schedule>>(
    `/schedule/update-schedule/${scheduleId}`,
    {
      method: "PATCH",
      body: payload,
    },
  );
}

export function publishSchedule(scheduleId: string) {
  return apiClient<ApiResponse<Schedule>>(
    `/schedule/publish-schedule/${scheduleId}`,
    { method: "PATCH" },
  );
}

export function deleteSchedule(scheduleId: string) {
  return apiClient<ApiResponse<Schedule>>(
    `/schedule/delete-schedule/${scheduleId}`,
    {
      method: "DELETE",
    },
  );
}

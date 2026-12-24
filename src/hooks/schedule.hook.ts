import {
  createSchedule,
  deleteSchedule,
  getAllSchedules,
  getMySchedules,
  publishSchedule,
  updateSchedule,
} from "@/api";
import type { ScheduleParams, UpdateSchedulePayload } from "@/types";
import {
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";

export function useCreateSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
      queryClient.invalidateQueries({ queryKey: ["schedule"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function useMySchedules(params: ScheduleParams) {
  return useQuery({
    queryKey: ["schedules", "my", params],
    queryFn: () => getMySchedules(params),
  });
}

export function useSuspenseMySchedules(params: ScheduleParams) {
  return useSuspenseQuery({
    queryKey: ["schedules", "my", params],
    queryFn: () => getMySchedules(params),
  });
}

export function useAllSchedules(params: ScheduleParams) {
  return useQuery({
    queryKey: ["schedules", "all", params],
    queryFn: () => getAllSchedules(params),
  });
}

export function useSuspenseAllSchedules(params: ScheduleParams) {
  return useSuspenseQuery({
    queryKey: ["schedules", "all", params],
    queryFn: () => getAllSchedules(params),
  });
}

export function useUpdateSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      scheduleId,
      payload,
    }: {
      scheduleId: string;
      payload: UpdateSchedulePayload;
    }) => updateSchedule(scheduleId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
      queryClient.invalidateQueries({ queryKey: ["schedule"] });
    },
  });
}

export function usePublishSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: publishSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
      queryClient.invalidateQueries({ queryKey: ["schedule"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

export function useDeleteSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
      queryClient.invalidateQueries({ queryKey: ["schedule"] });
      queryClient.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}

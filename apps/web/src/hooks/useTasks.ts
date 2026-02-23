"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/lib/api"
import type { Task } from "@/types/task"

// ── QUERY: fetch tasks for a project ──
export function useTasks(projectId: string) {
    return useQuery({
        queryKey: ["tasks", projectId],
        queryFn: () => api<Task[]>(`/api/v1/projects/${projectId}/tasks`),
        enabled: !!projectId,
    })
}

// ── MUTATION: create task ──
export function useCreateTask(projectId: string) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: { title: string; status?: string }) =>
            api<Task>(`/api/v1/projects/${projectId}/tasks`, {
                method: "POST",
                body: JSON.stringify(data),
            }),

            onSuccess: (newTask) => {
        // Option A: refetch the whole list
        // queryClient.invalidateQueries({ queryKey: ["tasks", projectId] })

        // Option B: optimistically add to cache (faster UX)
        queryClient.setQueryData<Task[]>(
            ["tasks", projectId],
            (old) => old ? [...old, newTask] : [newTask]
        )
    },
})
}

// ── MUTATION: update task ──
export function useUpdateTask(projectId: string) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ taskId, ...data }: { taskId: string } & Partial<Task>) =>
            api<Task>(`/api/v1/tasks/${taskId}`, {
                method: "PATCH",
                body: JSON.stringify(data),
            }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks", projectId] })
        },
    })
}
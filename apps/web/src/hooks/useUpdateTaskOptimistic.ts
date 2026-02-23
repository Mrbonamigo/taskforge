"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/lib/api"
import type { Task } from "@/types/task"

export function useUpdateTaskOptimistic(projectId: string) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ taskId, ...data }: { taskId: string } & Partial<Task>) =>
            api<Task>(`/api/v1/tasks/${taskId}`, {
                method: "PATCH", body: JSON.stringify(data),
            }),

    // 1. BEFORE the request — update cache immediately
    onMutate: async ({ taskId, ...data }) => {
        // Cancel any outgoing refetches
        await queryClient.cancelQueries({
            queryKey: ["tasks", projectId]
        })

        // Snapshot the previous value
        const previous = queryClient.getQueryData<Task[]>(
            ["tasks", projectId]
        )

            // Optimistically update the cache
            queryClient.setQueryData<Task[]>(
                ["tasks", projectId],
                (old) => old?.map(t =>
                    t.id === taskId ? { ...t, ...data } : t
                ) ?? []
            )

        // Return snapshot for rollback
        return { previous }
    },

        // 2. ON ERROR — rollback to snapshot
        onError: (_err, _vars, context) => {
        if (context?.previous) {
            queryClient.setQueryData(
                ["tasks", projectId],
                context.previous
            )
        }
    },

        // 3. ALWAYS — refetch to ensure consistency
        onSettled: () => {
        queryClient.invalidateQueries({
            queryKey: ["tasks", projectId]
        })
    },
})
}
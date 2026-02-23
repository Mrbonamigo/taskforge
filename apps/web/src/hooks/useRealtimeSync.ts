"use client"

import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { useSocketContext } from "@/hooks/useSocketContext"

/**
 * Bridges Socket.IO events with React Query cache.
 * When a task event arrives via WebSocket, invalidate the cache.
 */
export function useRealtimeSync(projectId: string) {
    const { socket, isConnected } = useSocketContext()
    const queryClient = useQueryClient()

    useEffect(() => {
        if (!socket || !isConnected) return

        const handleTaskEvent = () => {
            queryClient.invalidateQueries({
                queryKey: ["tasks", projectId]
            })
        }

        socket.on("task:created", handleTaskEvent)
        socket.on("task:updated", handleTaskEvent)
        socket.on("task:deleted", handleTaskEvent)

        return () => {
            socket.off("task:created", handleTaskEvent)
            socket.off("task:updated", handleTaskEvent)
            socket.off("task:deleted", handleTaskEvent)
        }
    }, [socket, isConnected, projectId, queryClient])
}
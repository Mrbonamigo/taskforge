'use client'

import { useEffect, useRef } from 'react'
import { useSocketContext } from '@/hooks/useSocketContext'
import type { TaskPayload } from '@/types/socket-events'

interface UseTaskEventsOptions {
    projectId: string
    onTaskCreated?: (task: TaskPayload) => void
    onTaskUpdated?: (task: TaskPayload) => void
    onTaskDeleted?: (data: { taskId: string }) => void
}

export function useTaskEvents({
                                  projectId,
                                  onTaskCreated,
                                  onTaskUpdated,
                                  onTaskDeleted,
                              }: UseTaskEventsOptions) {
    const { socket, isConnected } = useSocketContext()

    const callbacksRef = useRef({ onTaskCreated, onTaskUpdated, onTaskDeleted })
    callbacksRef.current = { onTaskCreated, onTaskUpdated, onTaskDeleted }

    useEffect(() => {
        if (!socket || !isConnected) return

        // Join the project room
        socket.emit('project:join', projectId)

        // Register event listeners
        const handleCreated = (task: TaskPayload) => {
            callbacksRef.current.onTaskCreated?.(task)
        }

        const handleUpdated = (task: TaskPayload) => {
            callbacksRef.current.onTaskUpdated?.(task)
        }

        const handleDeleted = (data: { taskId: string }) => {
            callbacksRef.current.onTaskDeleted?.(data)
        }

        socket.on('task:created', handleCreated)
        socket.on('task:updated', handleUpdated)
        socket.on('task:deleted', handleDeleted)

        return () => {
            socket.emit('project:leave', projectId)
            socket.off('task:created', handleCreated)
            socket.off('task:updated', handleUpdated)
            socket.off('task:deleted', handleDeleted)
        }
    }, [socket, isConnected, projectId])
}
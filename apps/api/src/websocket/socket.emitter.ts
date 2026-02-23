import type { Server } from 'socket.io'
import type { TaskPayload } from '../types/socket-events'

type TaskEvent = 'task:created' | 'task:updated'

/**
 * Emit a task event to all sockets in the project room.
 * Centralizes the emit logic to keep routes clean.
 */
export function emitTaskEvent(
    io: Server,
    event: TaskEvent,
    payload: TaskPayload
): void {
    const room = `project:${payload.projectId}`
    io.to(room).emit(event, payload)
}
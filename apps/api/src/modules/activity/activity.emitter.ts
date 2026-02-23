import { EventEmitter } from "events"

export const activityEmitter = new EventEmitter()
activityEmitter.setMaxListeners(100)

    interface ActivityEvent {
    type: "task_created" | "task_updated" | "task_deleted"
    | "member_joined" | "member_left"
    actor: { email: string }
    payload: Record<string, unknown>
    timestamp: string
}

export function emitActivity(projectId: string, event: ActivityEvent) {
    activityEmitter.emit(`project:${projectId}`, event)
}
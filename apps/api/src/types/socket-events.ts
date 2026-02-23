export interface ServerToClientEvents {

    'presence:joined': (data: {
        userId: string
        email: string
        joinedAt: string
    }) => void

    'presence:left': (data: {
        userId: string
        email: string
    }) => void

    'presence:update': (members: { userId: string; email: string }[]) => void

    'task:created': (task: TaskPayload) => void
    'task:updated': (task: TaskPayload) => void
    'task:deleted': (data: { taskId: string }) => void


    'notification:new': (data: {
        id: string
        type: string
        message: string
        createdAt: string
    }) => void
}


export interface ClientToServerEvents {
    'project:join': (projectId: string) => void
    'project:leave': (projectId: string) => void
}

// Shared task payload for socket events
export interface TaskPayload {
    id: string;
    title: string;
    status: string;
    priority: string;
    assigneeId: string | null;
    projectId: string;
    updatedAt: string;
}
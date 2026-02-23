export interface Task {
    id: string
    title: string
    status: string
    priority: string
    assigneeId: string | null
    projectId: string
    updatedAt?: string
    description?: string | null
    columnId?: string
}


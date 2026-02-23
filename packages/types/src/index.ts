type Brand<T, B extends string> = T & { __brand: B };


    export type UserId = Brand<string, "UserId">;
    export type ProjectId = Brand<string, "ProjectId">;
    export type TaskId = Brand<string, "TaskId">;
    export type TeamId = Brand<string, "TeamId">;


// ============================================
// Core entities
// ============================================
    export interface User {
    id: UserId;
    email: string;
    name: string;
    avatarUrl: string | null;
    role: UserRole;
    createdAt: Date;
}

export type UserRole = "owner" | "admin" | "member" | "viewer";


    export interface Task {
    id: TaskId;
    title: string;
    status: TaskStatus;
    priority: TaskPriority;
    assigneeId: UserId | null;
    projectId: ProjectId;
}

export type TaskStatus = "backlog" | "todo" | "in_progress" | "done";
export type TaskPriority = "urgent" | "high" | "medium" | "low";

// ============================================
// API Response wrapper
// ============================================
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    meta?: { page: number; total: number };
}
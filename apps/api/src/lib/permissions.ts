export type Action = "create" | "read" | "update" | "delete" | "manage";
export type Resource = "project" | "board" | "task" | "comment" | "member";

const PERMISSIONS: Record<string, Record<Resource, Action[]>> = {
    OWNER: {
        project: ["create", "read", "update", "delete", "manage"],
        board: ["create", "read", "update", "delete"],
        task: ["create", "read", "update", "delete"],
        comment: ["create", "read", "update", "delete"],
        member: ["create", "read", "update", "delete", "manage"],
    },
    ADMIN: {
        project: ["read", "update"],
        board: ["create", "read", "update", "delete"],
        task: ["create", "read", "update", "delete"],
        comment: ["create", "read", "update", "delete"],
        member: ["create", "read", "update"],
    },
    MEMBER: {
        project: ["read"],
        board: ["read"],
        task: ["create", "read", "update"],
        comment: ["create", "read", "update"],
        member: ["read"],
    },
    VIEWER: {
        project: ["read"],
        board: ["read"],
        task: ["read"],
        comment: ["read"],
        member: ["read"],
    },
};

export function hasPermission(
    role: string,
    resource: Resource,
    action: Action
): boolean {
    return PERMISSIONS[role]?.[resource]?.includes(action) ?? false;
}
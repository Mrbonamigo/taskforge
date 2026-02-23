export default {
    extends: ["@commitlint/config-conventional"],
    rules: {
        "scope-enum": [2, "always", [
            "auth", "task", "kanban", "notif", "socket",
            "prisma", "docker", "web", "api", "ci",
            "upload", "cache", "queue", "shared",
        ]],
    },
}
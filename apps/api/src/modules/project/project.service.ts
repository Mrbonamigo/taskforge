import { prisma } from "@taskforge/database";
import { redis } from "../../lib/redis";
import { cached } from "../../lib/cache";
import { NotFoundError, ForbiddenError } from "../../shared/errors";
import type { CreateProjectInput, UpdateProjectInput } from "./project.schema";

function generateSlug(name: string): string {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

export async function createProject(input: CreateProjectInput, userId: string) {
    const member = await prisma.member.findUnique({
        where: { userId_teamId: { userId, teamId: input.teamId } },
    });
    if (!member) {
        throw new ForbiddenError("You are not a member of this team");
    }

    const project = await prisma.project.create({
        data: {
            name: input.name,
            slug: generateSlug(input.name) + "-" + Date.now().toString(36),
            description: input.description ?? null,
            visibility: input.visibility,
            ownerId: userId,
            teamId: input.teamId,
            boards: {
                create: {
                    name: "Main Board",
                    columns: {
                        create: [
                            { name: "Backlog", order: 0 },
                            { name: "To Do", order: 1 },
                            { name: "In Progress", order: 2 },
                            { name: "Done", order: 3 },
                        ],
                    },
                },
            },
        },
        include: { boards: { include: { columns: true } } },
    });

    await redis.del("cache:user-projects:" + userId);
    return project;
}

export async function getProject(id: string) {
    const project = await cached(
        "project:" + id,
        () =>
            prisma.project.findUnique({
                where: { id },
                include: {
                    owner: { select: { id: true, name: true, avatarUrl: true } },
                    boards: {
                        include: {
                            columns: {
                                orderBy: { order: "asc" },
                                include: {
                                    tasks: {
                                        where: { deletedAt: null },
                                        orderBy: { order: "asc" },
                                    },
                                },
                            },
                        },
                    },
                },
            }),
        { ttl: 300 }
    );

    if (!project) throw new NotFoundError("Project", id);
    return project;
}

export async function updateProject(
    id: string,
    input: UpdateProjectInput,
    userId: string
) {
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundError("Project", id);
    if (project.ownerId !== userId)
        throw new ForbiddenError("Not the project owner");

    const updated = await prisma.project.update({
        where: { id },
        data: {
            ...input,
            slug: input.name ? generateSlug(input.name) + "-" + Date.now().toString(36) : undefined,
        },
    });

    await redis.del("cache:project:" + id);
    await redis.del("cache:user-projects:" + userId);
    return updated;
}

export async function deleteProject(id: string, userId: string) {
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundError("Project", id);
    if (project.ownerId !== userId)
        throw new ForbiddenError("Not the project owner");

    // Soft delete would require deletedAt field on Project model
    // For now, hard delete
    await prisma.project.delete({ where: { id } });

    await redis.del("cache:project:" + id);
    await redis.del("cache:user-projects:" + userId);
}
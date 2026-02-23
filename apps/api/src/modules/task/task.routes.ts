import { FastifyPluginAsync } from "fastify"
import { prisma } from "@taskforge/database"
import { createNotification } from "../notification/notification.service"
import { emitTaskEvent } from "../../websocket/socket.emitter"

const taskRoutes: FastifyPluginAsync = async (fastify) => {
    // ── CREATE TASK ──
    fastify.post<{
        Body: {
            title: string
            columnId: string
            status?: string
            priority?: string
            assigneeId?: string
            dueDate?: string
        }
    }>('/', {
        preHandler: [fastify.authenticate],
    }, async (request, reply) => {
        const { title, columnId, status, priority, assigneeId, dueDate } = request.body

        // Derive projectId via column → board
        const column = await prisma.column.findUnique({
            where: { id: columnId },
            include: { board: true },
        })
        if (!column) {
            return reply.status(404).send({ success: false, message: 'Column not found' })
        }

        const task = await prisma.task.create({
            data: {
                title,
                status: (status as any) || 'BACKLOG',
                priority: (priority as any) || 'MEDIUM',
                columnId,
                assigneeId,
                dueDate: dueDate ? new Date(dueDate) : undefined,
            },
        })

        emitTaskEvent(fastify.io, 'task:created', {
            id: task.id,
            title: task.title,
            status: task.status,
            priority: task.priority,
            assigneeId: task.assigneeId ?? null,
            projectId: column.board.projectId,
            updatedAt: task.updatedAt.toISOString(),
        })

        return reply.status(201).send({ success: true, data: task })
    })

    // ── UPDATE TASK ──
    fastify.patch<{
        Params: { taskId: string }
        Body: {
            title?: string
            status?: string
            priority?: string
            assigneeId?: string
            dueDate?: string
            columnId?: string
        }
    }>('/:taskId', {
        preHandler: [fastify.authenticate],
    }, async (request, reply) => {
        const { taskId } = request.params
        const updates = request.body

        // Get previous task state BEFORE updating
        const previousTask = await prisma.task.findUnique({
            where: { id: taskId },
            select: {
                assigneeId: true,
                column: { include: { board: true } },
            },
        })
        if (!previousTask) {
            return reply.status(404).send({ success: false, message: 'Task not found' })
        }
        const previousAssigneeId = previousTask.assigneeId

        const task = await prisma.task.update({
            where: { id: taskId },
            data: {
                ...(updates.title && { title: updates.title }),
                ...(updates.status && { status: updates.status as any }),
                ...(updates.priority && { priority: updates.priority as any }),
                ...(updates.assigneeId !== undefined && { assigneeId: updates.assigneeId }),
                ...(updates.dueDate && { dueDate: new Date(updates.dueDate) }),
                ...(updates.columnId && { columnId: updates.columnId }),
            },
            include: { column: { include: { board: true } } },
        })

        const projectId = task.column.board.projectId

        emitTaskEvent(fastify.io, "task:updated", {
            id: task.id,
            title: task.title,
            status: task.status,
            priority: task.priority,
            assigneeId: task.assigneeId ?? null,
            projectId,
            updatedAt: task.updatedAt.toISOString(),
        })

        // Send notification if assignee changed
        if (updates.assigneeId && updates.assigneeId !== previousAssigneeId) {
            await createNotification(fastify.io, {
                type: "TASK_ASSIGNED",
                message: `${request.user.email} assigned you to "${task.title}"`,
                userId: updates.assigneeId,
                metadata: {
                    taskId: task.id,
                    projectId,
                    actorEmail: request.user.email,
                },
            })
        }

        return reply.send({ success: true, data: task })
    })

    // ── DELETE TASK ──
    fastify.delete<{
        Params: { taskId: string }
    }>('/:taskId', {
        preHandler: [fastify.authenticate],
    }, async (request, reply) => {
        const { taskId } = request.params

        const task = await prisma.task.findUnique({
            where: { id: taskId },
            include: { column: { include: { board: true } } },
        })
        if (!task) {
            return reply.status(404).send({ success: false, message: 'Task not found' })
        }

        await prisma.task.delete({ where: { id: taskId } })

        const projectId = task.column.board.projectId
        fastify.io.to(`project:${projectId}`).emit('task:deleted', { taskId: task.id })

        return reply.status(204).send()
    })
}

export default taskRoutes

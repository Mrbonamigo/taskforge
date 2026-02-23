import { prisma, Prisma } from "@taskforge/database"
import type { Server } from "socket.io"

interface CreateNotificationInput {
    type: string
    message: string
    userId: string
    metadata?: Record<string, unknown>
}

/**
 * Create a notification, persist it, and emit via Socket.IO.
 * Single entry point for all notifications.
 */
export async function createNotification(
    io: Server,
    input: CreateNotificationInput
) {
    // 1. Persist to database
    const notification = await prisma.notification.create({
        data: {
            type: input.type,
            message: input.message,
            userId: input.userId,
            metadata: (input.metadata ?? {}) as Prisma.InputJsonValue,
        },
    })


        // 2. Emit to user's personal room
        io.to(`user:${input.userId}`).emit("notification:new", {
            id: notification.id,
            type: notification.type,
            message: notification.message,
            createdAt: notification.createdAt.toISOString(),
        })
    

        return notification
}

/** Get notifications with cursor-based pagination. */
export async function getUserNotifications(
    userId: string,
    options: { limit?: number; cursor?: string } = {}
) {
    const { limit = 20, cursor } = options
    return prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: limit,
        ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
    })
}

/** Mark notifications as read. */
export async function markAsRead(
    userId: string,
    notificationIds: string[]
) {
    return prisma.notification.updateMany({
        where: {
            id: { in: notificationIds },
            userId, // Security: only mark your own
        },
        data: { read: true },
    })
}

/** Count unread for badge display. */
export async function getUnreadCount(userId: string) {
    return prisma.notification.count({
        where: { userId, read: false },
    })
}
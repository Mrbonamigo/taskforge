import { FastifyPluginAsync } from "fastify"
import {
    getUserNotifications,
    markAsRead,
    getUnreadCount,
} from "./notification.service"

const notificationRoutes: FastifyPluginAsync = async (app) => {
    // GET /api/v1/notifications
    app.get("/", {
        preHandler: [app.authenticate],
    }, async (request) => {
        const { limit, cursor } = request.query as any
        const notifications = await getUserNotifications(
            request.user.userId,
            { limit: Number(limit) || 20, cursor }
        )
        return { success: true, data: notifications }
    })

    // GET /api/v1/notifications/unread-count
    app.get("/unread-count", {
        preHandler: [app.authenticate],
    }, async (request) => {
        const count = await getUnreadCount(request.user.userId)
        return { success: true, data: { count } }
    })

    // PATCH /api/v1/notifications/read
    app.patch("/read", {
        preHandler: [app.authenticate],
    }, async (request) => {
        const { ids } = request.body as { ids: string[] }
        await markAsRead(request.user.userId, ids)
        return { success: true }
    })
}

export default notificationRoutes
import type { FastifyInstance } from 'fastify'
import { authenticateSocket, AuthenticatedSocket } from "./socket.auth";
import {
    addPresence,
    removePresence,
    removePresenceAll,
    getPresence,
} from "../modules/presence/presence.service";

export function setupSocketGateway(fastify: FastifyInstance) {
    const io = fastify.io

    io.use((socket, next) => {
        authenticateSocket(socket, fastify)
            .then(() => next())
            .catch(next)
    })

    io.on('connection', (socket: AuthenticatedSocket) => {
        const { email } = socket.data
        fastify.log.info(`[Socket] Connected: ${email}`)

        // Personal room for direct notifications
        socket.join(`user:${socket.data.userId}`)

        socket.on("project:join", async (projectId: string) => {
            const room = `presence:${projectId}`
            socket.join(`project:${projectId}`)
            socket.join(room)

            await addPresence(projectId, {
                userId: socket.data.userId,
                email: socket.data.email,
                socketId: socket.id,
            })
            const members = await getPresence(projectId)
            io.to(room).emit("presence:update", members)
        })

        socket.on("project:leave", async (projectId: string) => {
            socket.leave(`project:${projectId}`)
            socket.leave(`presence:${projectId}`)
            await removePresence(projectId, socket.id)
            const members = await getPresence(projectId)
            io.to(`presence:${projectId}`).emit("presence:update", members)
        })

        // Clean up ALL presence rooms on disconnect
        socket.on("disconnect", async () => {
            const projects = await removePresenceAll(socket.id)
            for (const pid of projects) {
                const m = await getPresence(pid)
                io.to(`presence:${pid}`).emit("presence:update", m)
            }
        })
    })
}

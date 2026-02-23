import fp from 'fastify-plugin'
import { Server } from 'socket.io'
import type { FastifyInstance } from 'fastify'
import { setupSocketGateway } from '../websocket/socket.gateway'

export default fp(async function socketPlugin(
    fastify: FastifyInstance
) {
    const io = new Server(fastify.server, {
        cors: {
            origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
            credentials: true,
        },

        transports: ['websocket', 'polling'],

        pingInterval: 25000,
        pingTimeout: 20000,

        connectionStateRecovery: {
            maxDisconnectionDuration: 2 * 60 * 1000, // 2 minutos
            skipMiddlewares: true,
        },
    })

    fastify.decorate('io', io)

    fastify.addHook('onClose', () => {
        io.close()
    })

    setupSocketGateway(fastify)

    fastify.log.info('⚡ Socket.IO plugin registered')
})
import { FastifyPluginAsync } from "fastify"
import { activityEmitter } from "./activity.emitter"

const activityRoutes: FastifyPluginAsync = async (app) => {
    app.get("/:projectId/activity/stream", {
        preHandler: [app.authenticate],
    }, async (request, reply) => {
        const { projectId } = request.params as { projectId: string }


            // Set SSE headers
            reply.raw.writeHead(200, {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no",
            })

        reply.raw.write(": heartbeat\n\n")

        const handler = (data: any) => {
            reply.raw.write(`event: ${data.type}\ndata: ${JSON.stringify(data)}\n\n`)
        }
        activityEmitter.on(`project:${projectId}`, handler)

            const heartbeat = setInterval(() => {
            reply.raw.write(": heartbeat\n\n")
        }, 30000)

        request.raw.on("close", () => {
            activityEmitter.off(`project:${projectId}`, handler)
            clearInterval(heartbeat)
        })
    })
}
export default activityRoutes

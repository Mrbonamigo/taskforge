import Fastify, { FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import cookie from "@fastify/cookie";
import sensible from "@fastify/sensible";
import { errorHandler } from "./shared/error-handler";

// Plugins (add decorators — must be first)
import authPlugin from "./plugins/auth";
import redisPlugin from "./plugins/redis";
import socketPlugin from "./plugins/socket.plugin";

// Routes
import authRoutes from "./modules/auth/auth.routes";
import projectRoutes from "./modules/project/project.routes";
import taskRoutes from "./modules/task/task.routes";
import notificationRoutes from "./modules/notification/notification.routes";
import activityRoutes from "./modules/activity/activity.routes";

export type AppOptions = {
    logger?: boolean;
};

export async function buildServer(opts?: AppOptions): Promise<FastifyInstance> {
    const app = Fastify({
        logger:
            opts?.logger !== false
                ? {
                    level: process.env.LOG_LEVEL || "info",
                    transport:
                        process.env.NODE_ENV === "development"
                            ? { target: "pino-pretty", options: { colorize: true } }
                            : undefined,
                }
                : false,
    });

    // ── Error handler ──────────────────────────
    app.setErrorHandler(errorHandler);

    // ── Core plugins ───────────────────────────
    await app.register(cors, {
        origin: process.env.CORS_ORIGIN || "http://localhost:3000",
        credentials: true,
    });
    await app.register(helmet);
    await app.register(cookie);
    await app.register(sensible);

    // ── Custom plugins (decorators) ────────────
    await app.register(redisPlugin);
    await app.register(authPlugin);
    await app.register(socketPlugin);

    // ── Health check ───────────────────────────
    app.get("/health", async () => ({
        status: "ok",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    }));

    // ── Domain routes ──────────────────────────
    await app.register(authRoutes, { prefix: "/api/v1/auth" });
    await app.register(projectRoutes, { prefix: "/api/v1/projects" });
    await app.register(taskRoutes, { prefix: "/api/v1/tasks" });
    await app.register(notificationRoutes, { prefix: "/api/v1/notifications" });
    await app.register(activityRoutes, { prefix: "/api/v1/projects" });

    return app;
}
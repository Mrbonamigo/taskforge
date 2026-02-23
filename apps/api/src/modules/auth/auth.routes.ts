import { FastifyPluginAsync } from "fastify";
import { registerSchema, loginSchema } from "./auth.schema";
import { registerUser, loginUser, refreshTokens } from "./auth.service";
import { revokeRefreshToken } from "../../lib/session";

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/api/v1/auth",
    maxAge: 60 * 60 * 24 * 30, // 30 days
};

const authRoutes: FastifyPluginAsync = async (app) => {
    // POST /api/v1/auth/register
    app.post("/register", async (request, reply) => {
        const body = registerSchema.parse(request.body);
        const result = await registerUser(body);

        reply.setCookie("refreshToken", result.refreshToken, COOKIE_OPTIONS);

        return reply.code(201).send({
            success: true,
            data: {
                user: {
                    id: result.user.id,
                    email: result.user.email,
                    name: result.user.name,
                    role: result.user.role,
                },
                accessToken: result.accessToken,
            },
        });
    });

    // POST /api/v1/auth/login
    app.post("/login", async (request, reply) => {
        const body = loginSchema.parse(request.body);
        const result = await loginUser(body);

        reply.setCookie("refreshToken", result.refreshToken, COOKIE_OPTIONS);

        return reply.code(200).send({
            success: true,
            data: {
                user: {
                    id: result.user.id,
                    email: result.user.email,
                    name: result.user.name,
                    role: result.user.role,
                },
                accessToken: result.accessToken,
            },
        });
    });

    // POST /api/v1/auth/refresh
    app.post("/refresh", async (request, reply) => {
        const oldToken = (request.cookies as any)?.refreshToken;
        if (!oldToken) {
            return reply.code(401).send({
                success: false,
                error: { code: "UNAUTHORIZED", message: "No refresh token" },
            });
        }

        const result = await refreshTokens(oldToken);

        reply.setCookie("refreshToken", result.refreshToken, COOKIE_OPTIONS);

        return {
            success: true,
            data: { accessToken: result.accessToken },
        };
    });

    // POST /api/v1/auth/logout
    app.post("/logout", async (request, reply) => {
        const refreshToken = (request.cookies as any)?.refreshToken;
        if (refreshToken) {
            await revokeRefreshToken(refreshToken);
        }
        reply.clearCookie("refreshToken", { path: "/api/v1/auth" });
        return { success: true };
    });
};

export default authRoutes;
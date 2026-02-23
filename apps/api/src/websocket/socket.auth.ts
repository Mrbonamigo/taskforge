import type { Socket } from "socket.io";
import type { FastifyInstance } from "fastify";
import cookie from "cookie";
import { verifyAccessToken } from "../lib/jwt";

export interface AuthenticatedSocket extends Socket {
    data: {
        userId: string;
        email: string;
        role: string;
    };
}

export async function authenticateSocket(
    socket: Socket,
    fastify: FastifyInstance
) {
    try {
        const token =
            socket.handshake.auth?.token ||
            extractTokenFromCookie(socket.handshake.headers.cookie);

        if (!token) {
            throw new Error("Authentication token required");
        }

        const payload = verifyAccessToken(token);

        socket.data = {
            userId: payload.userId,
            email: payload.email,
            role: payload.role,
        };
    } catch (err) {
        fastify.log.warn(
            `[Socket] Auth failed: ${(err as Error).message}`
        );
        throw new Error("Authentication failed");
    }
}

function extractTokenFromCookie(
    cookieHeader: string | undefined
): string | null {
    if (!cookieHeader) return null;
    const cookies = cookie.parse(cookieHeader);
    return cookies.accessToken || null;
}



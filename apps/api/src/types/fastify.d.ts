import "fastify";
import { Redis } from "ioredis";
import { Server } from "socket.io";
import {
    ServerToClientEvents,
    ClientToServerEvents,
} from "./socket-events";

declare module "fastify" {
    interface FastifyInstance {
        authenticate: (
            request: FastifyRequest,
            reply: FastifyReply
        ) => Promise<void>;
        redis: Redis;
        io: Server<ClientToServerEvents, ServerToClientEvents>;
    }

    interface FastifyRequest {
        user: {
            userId: string;
            email: string;
            role: string;
        };
    }
}
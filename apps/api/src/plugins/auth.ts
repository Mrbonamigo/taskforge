import { FastifyPluginAsync, FastifyRequest, FastifyReply } from "fastify";
import fp from "fastify-plugin";
import { verifyAccessToken } from "../lib/jwt";
import { UnauthorizedError } from "../shared/errors";

const authPlugin: FastifyPluginAsync = async (app) => {
    app.decorate(
        "authenticate",
        async (request: FastifyRequest, _reply: FastifyReply) => {
            const header = request.headers.authorization;
            if (!header?.startsWith("Bearer ")) {
                throw new UnauthorizedError("Missing or invalid token");
            }

            const token = header.split(" ")[1];
            try {
                const payload = verifyAccessToken(token!);
                request.user = payload;
            } catch {
                throw new UnauthorizedError("Invalid or expired token");
            }
        }
    );
};

export default fp(authPlugin, { name: "auth" });
import { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { redis } from "../lib/redis";

const redisPlugin: FastifyPluginAsync = async (app) => {
    app.decorate("redis", redis);

    app.addHook("onClose", async () => {
        await redis.quit();
    });
};

export default fp(redisPlugin, { name: "redis" });
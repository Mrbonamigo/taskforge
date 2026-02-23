import { buildServer } from "./server";

async function main() {
    const server = await buildServer();

    const port = Number(process.env.PORT) || 4000;
    const host = process.env.HOST || "0.0.0.0";

    try {
        await server.listen({ port, host });
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }

    // Graceful shutdown
    const signals = ["SIGINT", "SIGTERM"];
    for (const signal of signals) {
        process.on(signal, async () => {
            server.log.info(`Received ${signal}, shutting down...`);
            await server.close();
            process.exit(0);
        });
    }
}

main();
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString =
    process.env.DATABASE_URL ||
    "postgresql://taskforge:taskforge123@127.0.0.1:5433/taskforge?schema=public";

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const g = globalThis as unknown as { prisma: PrismaClient | undefined };

export const prisma =
    g.prisma ??
    new PrismaClient({
        adapter,
        log:
            process.env.NODE_ENV === "development"
                ? ["query", "error", "warn"]
                : ["error"],
    });

if (process.env.NODE_ENV !== "production") {
    g.prisma = prisma;
}

export type { PrismaClient } from "@prisma/client";
export * from "@prisma/client";
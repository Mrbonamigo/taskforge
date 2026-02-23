import { prisma } from "@taskforge/database";
import { beforeAll, afterAll, beforeEach } from "vitest";


beforeAll(async () => {
    await prisma.$connect();
});

afterAll(async () => {
    await prisma.$disconnect();
});

beforeEach(async () => {

    // Clean tables in order (foreign keys!)
    await prisma.comment.deleteMany();
    await prisma.task.deleteMany();
    await prisma.column.deleteMany();
    await prisma.board.deleteMany();
    await prisma.project.deleteMany();
    await prisma.member.deleteMany();
    await prisma.team.deleteMany();
    await prisma.user.deleteMany();
});
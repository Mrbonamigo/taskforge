import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: "postgresql://taskforge:taskforge123@127.0.0.1:5433/taskforge?schema=public",
  },
});

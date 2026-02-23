# Build from monorepo root: docker build -f apps/api/Dockerfile .

FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/api/package.json ./apps/api/
COPY packages/database/package.json ./packages/database/
COPY packages/config/ ./packages/config/
COPY packages/types/ ./packages/types/
COPY packages/utils/ ./packages/utils/
COPY packages/ui/ ./packages/ui/
RUN HUSKY=0 npm ci

COPY packages/database ./packages/database
COPY apps/api ./apps/api

RUN rm -f apps/api/tsconfig.build.tsbuildinfo
RUN npx -w packages/database prisma generate
RUN npm run build -w apps/api

# ── Runner ──
FROM node:20-alpine
WORKDIR /app

# Copy root node_modules + api node_modules (deps split by npm workspaces)
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/apps/api/package.json ./apps/api/
COPY --from=builder /app/packages ./packages

RUN npm install -g tsx

EXPOSE 4000
CMD ["tsx", "apps/api/dist/index.js"]

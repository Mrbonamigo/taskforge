# Build from monorepo root: docker build -f apps/web/Dockerfile .

# ── Stage 1: Install ALL deps + build ──
# Using slim (Debian) instead of alpine to avoid native binding issues
# with Tailwind v4 (lightningcss + oxide)
FROM node:20-slim AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/web/package.json ./apps/web/
COPY packages/config/ ./packages/config/
COPY packages/types/ ./packages/types/
COPY packages/utils/ ./packages/utils/
COPY packages/ui/ ./packages/ui/
COPY packages/database/package.json ./packages/database/
RUN HUSKY=0 npm ci

COPY apps/web ./apps/web
COPY packages ./packages

# Force reinstall native bindings for Linux (npm ci uses Windows lockfile)
RUN npm install -w apps/web lightningcss @tailwindcss/oxide --force

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build -w apps/web

# ── Stage 2: Production runner ──
FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN groupadd --system --gid 1001 nodejs
RUN useradd --system --uid 1001 nextjs

COPY --from=builder /app/apps/web/public ./apps/web/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "apps/web/server.js"]

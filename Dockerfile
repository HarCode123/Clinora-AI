# =============================================================================
# Clinora AI — Production Multi-Stage Dockerfile
# Builds React/Vite frontend + Express/TypeScript backend into dist/
# =============================================================================

# Stage 1: Build frontend and backend bundles
FROM node:20-alpine AS builder

WORKDIR /app

# Install full dependency tree (including TypeScript, Vite, esbuild)
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source and compile production bundle
COPY . .
RUN npm run build

# Stage 2: Minimal production runtime image
FROM node:20-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Install production runtime dependencies only
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy built frontend static assets and compiled Express server bundle
COPY --from=builder /app/dist ./dist

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "dist/server.cjs"]

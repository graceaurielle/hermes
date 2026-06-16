# syntax=docker/dockerfile:1

# ============================================================
# Hermès — image Next.js (build + runtime)
# ============================================================

FROM node:20-slim AS base
# openssl est requis par les moteurs Prisma sur Debian slim.
RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# --- Dépendances (npm ci + prisma generate via postinstall) ---
FROM base AS deps
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci

# --- Build de l'application ---
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# --- Image finale ---
FROM base AS runner
ENV NODE_ENV=production
COPY --from=builder /app ./
EXPOSE 3000
# Au démarrage : synchronise le schéma, seed si la base est vide, puis lance le serveur.
CMD ["sh", "-c", "npx prisma db push --skip-generate && npx tsx prisma/seed-if-empty.ts && npm run start"]

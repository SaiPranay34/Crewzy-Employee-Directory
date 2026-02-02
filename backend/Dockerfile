
FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --only=production

# =====================================================================
# Stage 2 — Final runtime image
# Only production node_modules from Stage 1 come in.
# Source code is copied. No .env — docker-compose passes env vars
# at runtime via env_file, so secrets never bake into the image.
# =====================================================================
FROM node:18-alpine

WORKDIR /app

# node_modules from Stage 1 (production only)
COPY --from=builder /app/node_modules ./node_modules

# Application source — server.js, APIs/, db/, etc.
# .dockerignore keeps node_modules and .env out of this COPY
COPY . .

EXPOSE 8000

CMD ["node", "server.js"]
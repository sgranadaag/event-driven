# syntax=docker/dockerfile:1
FROM node:24.18.0-alpine AS base

# ---- dependencies ----
FROM base AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ---- prod dependencies ----
FROM base AS prod-dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# ---- development ----
FROM base AS development
WORKDIR /app
ENV NODE_ENV=development
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
EXPOSE 3002
CMD ["npm", "run", "start:dev"]

# ---- build ----
FROM base AS prod-build
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- production ----
FROM base AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=prod-build /app/dist ./dist
COPY --from=prod-dependencies /app/node_modules ./node_modules
USER 1000
EXPOSE 3002
CMD ["node", "dist/main"]

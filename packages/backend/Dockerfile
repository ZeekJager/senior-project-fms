# syntax=docker/dockerfile:1
# Production image of the API (FMS-105, docs/production-images.md). Build from the repository root:
#   docker build -f packages/backend/Dockerfile -t fms-backend:<commit> .
# TypeScript is compiled in a build stage; the image runs dist/ with production dependencies only,
# as the unprivileged `node` user. The layout mirrors the repository (/app/packages/backend), so the
# default ML_FEATURE_SPEC_PATH (../ai-service/feature_spec.json) and the migrations/ lookup both resolve.

ARG NODE_IMAGE=node:22-alpine

# 1. Every dependency, to compile.
FROM ${NODE_IMAGE} AS build
WORKDIR /app
ENV HUSKY=0
COPY package.json package-lock.json ./
COPY packages/backend/package.json packages/backend/
COPY packages/frontend/package.json packages/frontend/
COPY packages/eslint-plugin-fms/package.json packages/eslint-plugin-fms/
RUN npm ci --workspace fms-backend --include-workspace-root --ignore-scripts
COPY packages/backend/tsconfig.json packages/backend/tsconfig.build.json packages/backend/
COPY packages/backend/src packages/backend/src
COPY packages/backend/scripts packages/backend/scripts
RUN npm run build --workspace fms-backend

# 2. Production dependencies only: no tsx, no vitest, no swagger-ui-dist.
FROM ${NODE_IMAGE} AS prod-deps
WORKDIR /app
ENV HUSKY=0
COPY package.json package-lock.json ./
COPY packages/backend/package.json packages/backend/
COPY packages/frontend/package.json packages/frontend/
COPY packages/eslint-plugin-fms/package.json packages/eslint-plugin-fms/
RUN npm ci --workspace fms-backend --omit=dev --ignore-scripts && npm cache clean --force

# 3. What runs.
FROM ${NODE_IMAGE} AS runtime
# pg_dump and pg_restore for database backups (FMS-144): the server's major version, 16.
# npm, npx and corepack are only needed to build: nothing here runs them (the services and migrate start with node),
# and the copy of npm the Node image bundles carries its own dependencies' vulnerabilities into the image scan.
RUN apk add --no-cache postgresql16-client && apk upgrade --no-cache   && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack      /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
ENV NODE_ENV=production PORT=3000 STORAGE_LOCAL_DIR=/app/packages/backend/storage
# 32 threads for DNS lookups and the like (docs/resilience.md#found-while-drilling): while Redis is down, its 4 clients'
# reconnect lookups take about 4 s each and would fill Node's default 4, stalling every new database connection.
ENV UV_THREADPOOL_SIZE=32
WORKDIR /app/packages/backend
COPY --from=prod-deps /app/node_modules /app/node_modules
COPY packages/backend/package.json ./
COPY --from=build /app/packages/backend/dist ./dist
COPY packages/backend/migrations ./migrations
# The reports' PDF font (FMS-160, ADR-11): Latin and Ethiopic script, so Amharic names print.
COPY packages/backend/assets ./assets
COPY packages/ai-service/feature_spec.json /app/packages/ai-service/feature_spec.json
COPY packages/ai-service/trip_risk_spec.json /app/packages/ai-service/trip_risk_spec.json
COPY packages/ai-service/feature_spec_ev.json /app/packages/ai-service/feature_spec_ev.json
# Uploaded documents when STORAGE_DRIVER=local: mount a volume here (or use S3).
RUN mkdir -p storage && chown -R node:node storage
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=5s --start-period=20s --retries=6 \
  CMD wget -qO- http://127.0.0.1:3000/health/ready >/dev/null || exit 1
# Migrations: docker run --rm <image> node dist/scripts/migrate.js (needs DB_ADMIN_USER and DB_ADMIN_PASSWORD).
CMD ["node", "dist/src/server.js"]

# Build with the same maintained Node major as the locked project toolchain.
FROM node:24-bookworm-slim AS build
WORKDIR /app
RUN chown node:node /app
COPY --chown=node:node package.json package-lock.json ./
USER node
RUN npm ci --ignore-scripts --include=dev --no-fund
COPY --chown=node:node tsconfig.json vite.config.ts index.html ./
COPY --chown=node:node src/ ./src/
COPY --chown=node:node public/ ./public/
COPY --chown=node:node projects/ ./projects/
COPY --chown=node:node tests/ ./tests/
COPY --chown=node:node server/ ./server/
COPY --chown=node:node server.js ./server.js
RUN npm run build

# The HTTP server uses only Node built-ins; the browser bundles React.
# Do not ship build tools, node_modules, tests, or the Git repository.
FROM node:24-bookworm-slim AS runtime
ENV NODE_ENV=production
ENV PORT=3000
WORKDIR /app
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/dist/ ./dist/
COPY --from=build /app/server.js ./server.js
COPY --from=build /app/server/ ./server/
COPY --from=build /app/projects/registry.json ./projects/registry.json
COPY --from=build /app/projects/nuit-de-l-info/challenges/catalog.json ./projects/nuit-de-l-info/challenges/catalog.json
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT + '/health', {signal: AbortSignal.timeout(3000)}).then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
CMD ["node", "server.js"]

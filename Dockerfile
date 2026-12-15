# syntax=docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183

FROM oven/bun:1.4.4-alpine@sha256:4cf82f5686b196504fe119db3fcd9185b191f82ece82c40680e597228ec6070a AS bun

# Build on the same Node image the app runs on, with Bun only installing
# packages. Nitro traces the server's dependencies into .output using the
# build runtime's module resolution: under Bun, `undici` and `ws` count as
# built-in modules, so a dependency needing either (jsdom needs undici) is
# left out of .output and fails on Node with "Cannot find module". The
# runtime image also keeps native modules built for the runtime's libc
FROM node:22-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a AS base
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app

# Build
FROM base AS builder
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
# The built commit becomes the build id (thornberry appBuildId), so a tab
# left open across a deploy can tell it is behind
ARG GIT_SHA=unknown
# With Node installed, `bun run` runs Node-shebang tools (Vite) with Node
RUN bun run build

# Run on Node: Bun does not resolve the externalized Nitro packages (srvx,
# react-dom/server) the server output imports
FROM node:22-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a AS runner
WORKDIR /app
ENV NODE_ENV=production

# Nitro bundles production deps into .output/server/node_modules.
COPY --from=builder /app/.output ./.output

EXPOSE 3000
# Raise the max request-header size so large many-workspace auth cookies do not trip HTTP 431
CMD ["node", "--max-http-header-size=65536", ".output/server/index.mjs"]

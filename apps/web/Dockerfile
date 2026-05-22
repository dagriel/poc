FROM node:20-alpine

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-workspace.yaml /app/
COPY apps/web/package.json /app/apps/web/package.json

RUN pnpm install --no-frozen-lockfile

COPY apps/web /app/apps/web
COPY packages /app/packages

WORKDIR /app/apps/web

EXPOSE 3000

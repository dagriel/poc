FROM node:20-alpine

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable

WORKDIR /app

COPY package.json package-lock.json pnpm-workspace.yaml /app/
COPY apps/web/package.json /app/apps/web/package.json

RUN npm install
RUN cd /app/apps/web && npm install

COPY apps/web /app/apps/web

WORKDIR /app/apps/web

EXPOSE 3000

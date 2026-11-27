FROM node:22-bookworm-slim AS base

# Install Chromium dependencies for Puppeteer
RUN apt-get update && apt-get install -y --no-install-recommends \
    chromium \
    fonts-liberation \
    fonts-noto \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /app

COPY package.json ./
COPY packages/shared/package.json ./packages/shared/
COPY backend/package.json ./backend/

RUN npm install --workspace=packages/shared --workspace=backend

COPY packages/shared ./packages/shared
COPY backend ./backend

RUN npm --workspace=packages/shared run build
RUN npm --workspace=backend run prisma:generate
RUN npm --workspace=backend run build

EXPOSE 4000

CMD ["sh", "-c", "npx --workspace=backend prisma migrate deploy && node backend/dist/server.js"]

FROM node:18-alpine AS base

WORKDIR /usr/src/app

RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

FROM base AS deps

COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm ci

FROM base AS build

COPY package.json package-lock.json* tsconfig.json ./
COPY src ./src
RUN npm install && npm run build

FROM node:18-alpine AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production

COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY --from=build /usr/src/app/dist ./dist
COPY .env.example ./env.template

USER nodejs

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --retries=5 \
  CMD wget -qO- http://127.0.0.1:4000/health || exit 1

CMD ["node", "dist/server.js"]


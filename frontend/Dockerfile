FROM node:18-alpine AS build

WORKDIR /usr/src/app

COPY package.json package-lock.json* ./
RUN npm ci

COPY tsconfig.json vite.config.ts index.html ./ 
COPY src ./src

RUN npm run build

FROM nginx:1.27-alpine AS frontend

WORKDIR /usr/share/nginx/html

COPY --from=build /usr/src/app/dist ./

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --retries=5 \
  CMD wget -qO- http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]


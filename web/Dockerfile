# ========== BUILD ==========
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY shared/package*.json ./shared/
COPY web/package*.json ./web/

RUN npm install

COPY . .

WORKDIR /app/web

ENV VITE_API_URL=/api
ENV VITE_APP_VERSION="0.1"

RUN npx vite build

# ========== RUN ==========
FROM nginx:alpine

COPY web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/web/dist /usr/share/nginx/html


EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
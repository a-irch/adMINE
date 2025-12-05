ARG APP_VERSION=0.1

# ========== BUILD ==========
FROM node:22-alpine AS builder

ARG APP_VERSION

RUN npm install -g tsc-alias

WORKDIR /build

COPY package*.json ./
COPY api/package*.json ./api/
COPY shared/package*.json ./shared/
COPY web/package*.json ./web/

RUN npm install

COPY . .

RUN npm run build --workspace=api
RUN npm run build --workspace=shared

ENV ADMINE_HOME_FOLDER="/build/db"
RUN mkdir -p /build/db
RUN npm run init

WORKDIR /build/web

ENV VITE_API_URL=/api
ENV VITE_APP_VERSION=$APP_VERSION

RUN npx vite build

# ========== RUN ==========
FROM node:22-alpine 

ARG APP_VERSION

RUN apk add --no-cache nginx openjdk21-jre supervisor

WORKDIR /adMINE
RUN mkdir -p /adMINE/data/servers
COPY --from=builder /build/db/datas.db /adMINE/data/datas.db

WORKDIR /adMINE/app

COPY --from=builder /build/package*.json ./
COPY --from=builder /build/node_modules ./node_modules
COPY --from=builder /build/api/dist ./

COPY --from=builder /build/web/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/http.d/default.conf
COPY supervisord.conf /etc/supervisord.conf

RUN chown -R node:node /adMINE

ENV ADMINE_HOME_FOLDER="/adMINE/data"
ENV PORT=3000
ENV APP_VERSION=$APP_VERSION

EXPOSE 80 25565

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
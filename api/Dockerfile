# ========== BUILD ==========
FROM node:22-alpine AS builder

WORKDIR /build

COPY package*.json ./
COPY api/package*.json ./api/
COPY shared/package*.json ./shared/

RUN npm install

COPY . .

RUN npm run build --workspace=api
RUN npm run build --workspace=shared

ENV ADMINE_HOME_FOLDER="/build/db"
RUN mkdir -p /build/db
RUN npm run init

# ========== RUN ==========
FROM node:22-alpine AS runner
RUN apk add --no-cache openjdk21-jre

WORKDIR /adMINE/data
RUN mkdir -p servers
COPY --from=builder /build/db/datas.db datas.db

ENV ADMINE_HOME_FOLDER="/adMINE/data"
ENV APP_VERSION="0.1"

WORKDIR /adMINE/app

COPY --from=builder /build/package*.json ./
COPY --from=builder /build/node_modules ./node_modules
COPY --from=builder /build/api/dist ./

EXPOSE 3000 25565

RUN chown -R node:node /adMINE
USER node

CMD ["node", "api/src/server.js"]
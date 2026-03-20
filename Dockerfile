FROM node:22-alpine AS builder

WORKDIR /app

# Copy workspace root
COPY package.json ./

# Copy both packages (web needs server's schema)
COPY BalatroMultiplayerAPI-Server/package.json ./BalatroMultiplayerAPI-Server/
COPY BalatroMultiplayerAPI-Web/package.json ./BalatroMultiplayerAPI-Web/

RUN npm install --workspaces

COPY BalatroMultiplayerAPI-Server/src ./BalatroMultiplayerAPI-Server/src
COPY BalatroMultiplayerAPI-Web ./BalatroMultiplayerAPI-Web
COPY .env BalatroMultiplayerAPI-Web/.env

WORKDIR /app/BalatroMultiplayerAPI-Web
RUN npx svelte-kit sync && npm run build

# ---- runtime ----
FROM node:22-alpine

WORKDIR /app

COPY --from=builder /app/BalatroMultiplayerAPI-Web/build ./build
COPY --from=builder /app/BalatroMultiplayerAPI-Web/package.json ./
COPY --from=builder /app/node_modules ./node_modules

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "build"]

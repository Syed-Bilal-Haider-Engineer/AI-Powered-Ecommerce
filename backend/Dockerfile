FROM node:20-alpine AS builder

RUN corepack enable && corepack prepare pnpm@10.19.0 --activate

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

RUN ls dist/scripts/

FROM node:20-alpine AS runner

RUN corepack enable && corepack prepare pnpm@10.19.0 --activate

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod

COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 5000

# Run migrations then start
CMD ["sh", "-c", "node dist/scripts/db_script.js && node dist/index.js"]
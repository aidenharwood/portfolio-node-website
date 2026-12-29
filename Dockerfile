FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
RUN npm i -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
# Routes and caching are in public/serve.json. Anything else gets 404.html, a copy of the
# app that shows its own "not found" page. Not -s, which answers a missing script with a web
# page and a 200, for browsers and Cloudflare to cache as if it were the script.
CMD ["serve", "dist"]

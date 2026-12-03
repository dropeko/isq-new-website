# Imagem do site novo ISQ Brasil — ambiente de desenvolvimento e produção local.
# Como usar: docs/v2/ambiente-em-conteiner.md
#
# Alvos:
#   dev    → next dev com o código montado do host (compose, serviço web)
#   runner → build de produção standalone, igual ao que vai para o ar (compose, perfil prod)

ARG NODE_IMAGE=docker.io/library/node:24.15.0-bookworm-slim

FROM ${NODE_IMAGE} AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Dependências instaladas dentro do Linux: binários nativos (sharp, compilador do
# Next.js) nunca vêm do node_modules do Windows.
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS dev
ENV NODE_ENV=development
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev:container"]

FROM base AS builder
ENV NODE_ENV=production
ENV NEXT_OUTPUT=standalone
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Produção: só o servidor standalone e os estáticos, rodando sem root.
FROM base AS runner
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
RUN groupadd --system --gid 1001 nodejs \
 && useradd --system --uid 1001 --gid nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]

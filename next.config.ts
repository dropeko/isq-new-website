import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Só a imagem de produção em contêiner (Dockerfile, alvo runner) define NEXT_OUTPUT;
  // na Vercel e no npm run build comum o build segue o padrão.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  experimental: {
    // O next dev mantém um AGENTS.md com regras para agentes de IA (mantidas) e,
    // por padrão, um bloco pedindo para seguir lembretes de upgrade da CLI.
    // Atualizações de versão entram pelo backlog, não pela CLI (decisão Q39).
    agentUpgrade: false,
  },
  images: {
    // O Next.js 16 só aceita as qualidades listadas aqui; o HeroVisual usa 85.
    qualities: [75, 85],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default withNextIntl(nextConfig);

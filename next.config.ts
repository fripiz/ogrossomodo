import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Environnement Vercel (production / preview / development) figé au build :
  // le mode brouillon (textes « à compléter ») n'apparaît jamais en production.
  env: {
    NEXT_PUBLIC_SITE_ENV: process.env.VERCEL_ENV ?? "development",
  },
  poweredByHeader: false,
  // En-têtes de sécurité : affichage en iframe limité au site lui-même et au
  // dashboard FidelityApp (aperçu), pas de devinette du type de fichier.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://fidelityapp.fr https://*.fidelityapp.fr" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

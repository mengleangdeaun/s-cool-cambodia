import type { NextConfig } from "next";

/** Old Wix URLs → new URLs. Every entry is covered by e2e/redirects.spec.ts. */
export const legacyRedirects: Record<string, string> = {
  "/heat-protection": "/products/automotive-heat-protection-film",
  "/ppf": "/products/paint-protection-film",
  "/stone-plex": "/products/windshield-protection-film",
  "/commercial": "/products/architectural-sun-control-film",
  "/securityfilm": "/products/safety-security-film",
  "/decorativefilm": "/products/architectural-decorative-film",
  "/smartfilm": "/products/smart-film",
  "/shop": "/products",
  "/event": "/news",
  "/gallery": "/projects",
  "/career": "/careers",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  output: "standalone",
  poweredByHeader: false,
  // Keystatic's GitHub mode redirects dev from localhost to 127.0.0.1 (its OAuth callback host).
  allowedDevOrigins: ["127.0.0.1"],
  // Keystatic content is read from disk; make sure it ships with the standalone server.
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return Object.entries(legacyRedirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;

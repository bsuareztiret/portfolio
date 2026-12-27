import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL('https://www.jeremybocquet.xyz/images/artsonore/Gribouillage-exquis/2.jpg'),
      new URL('https://www.deddesigns.net/images/designs/drum/drum_tot.png'),
      new URL('https://www.reikibeny.be/documents/img/shooting/AM_115.jpeg')
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

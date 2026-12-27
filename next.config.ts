import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? '/portfolio' : '',
  trailingSlash: true,
  /* config options here */
  images: {
    unoptimized: true,
    remotePatterns: [
      new URL('https://www.jeremybocquet.xyz/images/artsonore/Gribouillage-exquis/2.jpg'),
      new URL('https://www.deddesigns.net/images/designs/drum/drum_tot.png'),
      new URL('https://www.reikibeny.be/documents/img/shooting/AM_115.jpeg')
    ],
  },
  experimental: {
    agentFeedback: true,
  },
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

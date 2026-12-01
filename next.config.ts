import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site (docs/03-architecture.md): no Cache Components, so unknown piece URLs return a real 404.
  images: { formats: ['image/avif', 'image/webp'] },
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

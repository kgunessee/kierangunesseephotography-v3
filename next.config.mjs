/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/gallery-menu", destination: "/gallery", permanent: true },
      { source: "/photography", destination: "/gallery", permanent: true },
      { source: "/astrophotography", destination: "/astro", permanent: true },
    ];
  },
};

export default nextConfig;

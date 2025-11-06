import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      // add more if you use them:
      // { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

export default nextConfig;

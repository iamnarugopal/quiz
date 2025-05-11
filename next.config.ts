import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: "build",
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;

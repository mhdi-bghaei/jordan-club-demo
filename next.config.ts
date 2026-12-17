import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/jordan-club-demo",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
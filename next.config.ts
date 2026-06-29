import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  transpilePackages: ["@splinetool/react-spline", "@splinetool/runtime"],
  images: {
    formats: ["image/webp"],
  },
};

export default nextConfig;

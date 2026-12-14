import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: { agentFeedback: true },
  reactCompiler: true,
};

export default nextConfig;

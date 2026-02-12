import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow dev server to accept connections when opening browser (Windows)
  allowedDevOrigins: ["localhost", "127.0.0.1"],
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [{ source: "/writing", destination: "/projects", permanent: true }];
  },
};

export default nextConfig;

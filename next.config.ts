import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/supplier",
  output: "standalone",
  poweredByHeader: false,
  trailingSlash: true,
  async redirects() {
    return [
      // Next adds basePath to both sides: repair URLs saved by older releases.
      {
        source: "/supplier/:path*",
        destination: "/:path*/",
        permanent: false,
      },
    ];
  },
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;

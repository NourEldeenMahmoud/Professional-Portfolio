import type { NextConfig } from "next";

const assetOrigin = new URL(
  process.env.NEXT_PUBLIC_ASSET_ORIGIN ?? "https://www.noureldeendev.me",
);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: assetOrigin.protocol.replace(":", "") as "http" | "https",
        hostname: assetOrigin.hostname,
        port: assetOrigin.port,
        pathname: "/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/projects/:path*",
        destination: `${assetOrigin.origin}/projects/:path*`,
      },
    ];
  },
};

export default nextConfig;

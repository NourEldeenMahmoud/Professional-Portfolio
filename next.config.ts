import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/:locale(en|ar)/projects/frontend-mini-projects",
        destination:
          "https://noureldeenmahmoud.github.io/frontend-mini-projects/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

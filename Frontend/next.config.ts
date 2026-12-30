import type { NextConfig } from "next";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:3000";

const NOINDEX_HEADER = [
  {
    key: "X-Robots-Tag",
    value: "noindex, nofollow",
  },
];

const NOINDEX_SOURCES = [
  "/admin",
  "/admin/:path*",
  "/dashboard",
  "/my-pastes",
  "/bookmarks",
  "/analytics",
  "/settings",
  "/settings/:path*",
  "/auth/callback",
  "/verified",
  "/embed/:path*",
  "/p/:id/edit",
  "/p/:id/revisions",
  "/p/:id/raw",
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async headers() {
    return NOINDEX_SOURCES.map((source) => ({
      source,
      headers: NOINDEX_HEADER,
    }));
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${BACKEND_URL}/api/v1/:path*`,
      },
      {
        source: "/embed-server/:id",
        destination: `${BACKEND_URL}/embed/:id`,
      },
    ];
  },
};

export default nextConfig;

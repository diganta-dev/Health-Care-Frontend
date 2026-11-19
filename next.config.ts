import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_API_BASE_URL:
      process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ??
      "https://healthcare-backend-omega-five.vercel.app/api/v1",
    NEXT_PUBLIC_GOOGLE_CLIENT_ID:
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() ??
      "449820098975-d0ut01ddloo9do6uq6dr2oqt3hbjhnp7.apps.googleusercontent.com",
  },
};

export default nextConfig;

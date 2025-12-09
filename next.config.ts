import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "*.pexels.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "*.cloudinary.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;

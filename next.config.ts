import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-1502602898657-3e91760cbb34",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-1522547902298-51566e4fb383",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-1526495124232-a04e1849168c",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-1524492412937-b28074a5d7da",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/premium_photo-1661954654458-c673671d4a08",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/premium_photo-1675975678457-d70708bf77c8",
      },
      {
        protocol: "https",
        hostname: "assets.aceternity.com",
        pathname: "/macbook.png",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

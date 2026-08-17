import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "three",
      "framer-motion",
      "gsap",
      "@reduxjs/toolkit",
      "clsx",
      "tailwind-merge",
    ],
  },
};

export default nextConfig;

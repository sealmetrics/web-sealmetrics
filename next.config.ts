import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  output: "export",
  turbopack: {
    root: process.cwd(),
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

// Compiles content/docs (source.config.ts) for /docs/.
const withMDX = createMDX();

export default withMDX(nextConfig);

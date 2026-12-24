import type { NextConfig } from "next";

// Static site: `npm run build` writes plain files to /out.
const nextConfig: NextConfig = {
  output: "export",
  assetPrefix: process.env.ASSET_PREFIX || undefined,
};

export default nextConfig;

import type { NextConfig } from "next";

// Static site: `npm run build` writes plain files to /out.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /en/ works on any host
  assetPrefix: process.env.ASSET_PREFIX || undefined,
};

export default nextConfig;

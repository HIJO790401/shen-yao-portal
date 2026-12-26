import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Preserve the initial HTML head for page previews and clients without JavaScript.
  htmlLimitedBots: /.*/,
};

export default nextConfig;

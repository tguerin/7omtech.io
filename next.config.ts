import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: Netlify serves `out/`. Redirects live in netlify.toml.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;

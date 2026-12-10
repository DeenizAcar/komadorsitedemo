import type { NextConfig } from "next";

// GitHub Pages project page: https://<kullanıcı>.github.io/komadorsitedemo/
// Yerelde `npm run dev` kökten çalışsın diye basePath yalnızca production derlemede uygulanır.
const repo = "komadorsitedemo";
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? `/${repo}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: isProd ? `/${repo}/` : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;

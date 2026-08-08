/** @type {import("next").NextConfig} */
const isGh = process.env.GH_PAGES === "true";
const isGhRoot = process.env.GH_ROOT === "true";
const isCf = process.env.CF_PAGES === "true";

const nextConfig = {
  output: (isGh || isGhRoot || isCf) ? "export" : undefined,
  trailingSlash: true,
  basePath: isGh ? "/tarot" : "",
  assetPrefix: (isGh ? "/tarot/" : ""),
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.fallback = config.resolve.fallback || {};
    config.resolve.fallback.fs = false;
    config.resolve.fallback.path = false;
    config.resolve.fallback.crypto = false;
    return config;
  },
};

export default nextConfig;

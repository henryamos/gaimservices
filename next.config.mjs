import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
  output: process.env.NETLIFY === "true" ? "export" : undefined,
};

export default nextConfig;

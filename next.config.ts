import type { NextConfig } from "next";

/**
 * All demo data lives in the browser, so the app renders static shells and
 * hydrates from localStorage. Cache Components is therefore left off.
 */
const nextConfig: NextConfig = {
  images: { qualities: [75, 85] },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;

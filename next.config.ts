import type { NextConfig } from "next";


const nextConfig: NextConfig = {
    /* config options here */
    reactStrictMode: true,
    compiler: {
        styledComponents: true,
    },
    transpilePackages: ["next-seo", "styled-components"],
    turbopack: {
        resolveAlias: {
            "next-seo": "next-seo/lib/next-seo.js",
        },
    },
    images: {
        unoptimized: false,
    },
    allowedDevOrigins: ["local-origin.dev", "*.local-origin.dev"],
    experimental: {
        largePageDataBytes: 160 * 1000,
    },
};

export default nextConfig;

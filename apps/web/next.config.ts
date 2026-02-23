import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "standalone",
    transpilePackages: [
        "@taskforge/types",
        "@taskforge/utils",
        "@taskforge/ui",
    ],
    reactStrictMode: true,
    async rewrites() {
        return [{
            source: "/api/v1/:path*",
            destination: "http://localhost:4000/api/v1/:path*",
        }];
    },
};

export default nextConfig;
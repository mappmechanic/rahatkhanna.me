/** @type {import('next').NextConfig} */
import withSvgr from "next-svgr";

const isProduction = process.env.VERCEL_ENV === "production";

const nextConfig = {
  transpilePackages: ["three"],
  async redirects() {
    return [
      { source: "/writing", destination: "/vision", statusCode: 301 },
      { source: "/writing/:path*", destination: "/vision", statusCode: 301 },
      { source: "/os", destination: "/vision", statusCode: 301 },
      { source: "/os/:path*", destination: "/vision", statusCode: 301 },
      { source: "/ai-multiverse", destination: "/vision", statusCode: 301 },
      { source: "/ai-multiverse/:path*", destination: "/vision", statusCode: 301 },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.rahatkhanna.me" }],
        destination: "https://rahatkhanna.me/:path*",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    if (isProduction) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default withSvgr(nextConfig);
